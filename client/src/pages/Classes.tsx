import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface ClassData {
  class: string;
  studentCount: number;
}

export default function Classes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [gradeFilter, setGradeFilter] = useState("");

  const { data: classes, isLoading } = useQuery<ClassData[]>({
    queryKey: ["/api/classes"],
  });

  const getGradeLevel = (className: string) => {
    const grade = parseInt(className.split('-')[0]);
    return grade;
  };

  const getGradeColor = (grade: number) => {
    const colors = [
      "bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400",
      "bg-orange-100 dark:bg-orange-900/20 text-orange-700 dark:text-orange-400",
      "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400",
      "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400",
      "bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400",
      "bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400",
      "bg-pink-100 dark:bg-pink-900/20 text-pink-700 dark:text-pink-400",
      "bg-indigo-100 dark:bg-indigo-900/20 text-indigo-700 dark:text-indigo-400",
      "bg-cyan-100 dark:bg-cyan-900/20 text-cyan-700 dark:text-cyan-400",
      "bg-teal-100 dark:bg-teal-900/20 text-teal-700 dark:text-teal-400",
      "bg-violet-100 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400",
    ];
    return colors[grade - 1] || colors[0];
  };

  const filteredClasses = classes?.filter((classItem) => {
    const matchesSearch = classItem.class.toLowerCase().includes(searchTerm.toLowerCase());
    const grade = getGradeLevel(classItem.class);
    const matchesGrade = gradeFilter === "" || grade.toString() === gradeFilter;
    return matchesSearch && matchesGrade;
  }) || [];

  return (
    <div className="fade-in p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Siniflar ro'yxati
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Maktabdagi barcha siniflar va ularning ma'lumotlari
        </p>
      </div>

      {/* Filter and Search */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Label htmlFor="search-class" className="text-sm font-medium mb-2">
                Sinif nomi bo'yicha qidirish
              </Label>
              <Input
                id="search-class"
                type="text"
                placeholder="Masalan: 7-J, 8-I..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                data-testid="input-search-class"
              />
            </div>
            <div className="sm:w-48">
              <Label className="text-sm font-medium mb-2">Sinf darajasi</Label>
              <Select value={gradeFilter} onValueChange={setGradeFilter}>
                <SelectTrigger data-testid="select-grade-filter">
                  <SelectValue placeholder="Barchasi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Barchasi</SelectItem>
                  {Array.from({ length: 11 }, (_, i) => i + 1).map((grade) => (
                    <SelectItem key={grade} value={grade.toString()}>
                      {grade}-sinf
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Classes Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <div className="loader"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredClasses.map((classItem) => {
            const grade = getGradeLevel(classItem.class);
            return (
              <Card
                key={classItem.class}
                className="hover:shadow-md transition-shadow cursor-pointer"
                data-testid={`card-class-${classItem.class}`}
              >
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {classItem.class}
                    </h3>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${getGradeColor(grade)}`}
                    >
                      {grade}-sinf
                    </span>
                  </div>
                  <div className="space-y-2">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <i className="fas fa-users mr-2"></i>
                      O'quvchilar:{" "}
                      <span className="font-medium" data-testid={`text-student-count-${classItem.class}`}>
                        {classItem.studentCount} nafar
                      </span>
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      <i className="fas fa-chalkboard-teacher mr-2"></i>
                      Sinf rahbari:{" "}
                      <span className="font-medium">
                        Taqsimlangan emas
                      </span>
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {filteredClasses.length === 0 && !isLoading && (
        <div className="text-center py-8">
          <p className="text-gray-600 dark:text-gray-400">
            Qidiruv shartlariga mos siniflar topilmadi
          </p>
        </div>
      )}
    </div>
  );
}
