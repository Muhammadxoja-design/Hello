import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import StudentModal from "@/components/StudentModal";
import type { Person } from "@shared/schema";

interface StudentsResponse {
  people: Person[];
  total: number;
}

export default function Students() {
  const [searchName, setSearchName] = useState("");
  const [classFilter, setClassFilter] = useState("");
  const [genderFilter, setGenderFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const limit = 20;
  const offset = (currentPage - 1) * limit;

  const { data, isLoading } = useQuery<StudentsResponse>({
    queryKey: ["/api/people", { name: searchName, class: classFilter, gender: genderFilter, limit, offset }],
  });

  const { data: classesData } = useQuery<Array<{ class: string; studentCount: number }>>({
    queryKey: ["/api/classes"],
  });

  const handleSearch = () => {
    setCurrentPage(1);
  };

  const handleViewStudent = (studentId: number) => {
    setSelectedStudentId(studentId);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedStudentId(null);
  };

  const formatGender = (gender: string) => {
    return gender === "Мужской" ? "Erkak" : "Ayol";
  };

  const getInitial = (name: string) => {
    return name.charAt(0).toUpperCase();
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      "bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400",
      "bg-blue-100 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400",
      "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400",
      "bg-purple-100 dark:bg-purple-900/20 text-purple-700 dark:text-purple-400",
      "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400",
      "bg-pink-100 dark:bg-pink-900/20 text-pink-700 dark:text-pink-400",
    ];
    return colors[name.length % colors.length];
  };

  const totalPages = Math.ceil((data?.total || 0) / limit);

  return (
    <div className="fade-in p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          O'quvchilar ro'yxati
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Ma'lumotlar bazasidagi barcha o'quvchilar ma'lumotlari
        </p>
      </div>

      {/* Search and Filters */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <Label htmlFor="search-name" className="text-sm font-medium mb-2">
                To'liq ismi
              </Label>
              <Input
                id="search-name"
                type="text"
                placeholder="O'quvchi ismini kiriting..."
                value={searchName}
                onChange={(e) => setSearchName(e.target.value)}
                data-testid="input-search-name"
              />
            </div>
            <div>
              <Label className="text-sm font-medium mb-2">Sinfi</Label>
              <Select value={classFilter} onValueChange={setClassFilter}>
                <SelectTrigger data-testid="select-class-filter">
                  <SelectValue placeholder="Barcha siniflar" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Barcha siniflar</SelectItem>
                  {classesData?.map((classItem) => (
                    <SelectItem key={classItem.class} value={classItem.class}>
                      {classItem.class}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-sm font-medium mb-2">Jinsi</Label>
              <Select value={genderFilter} onValueChange={setGenderFilter}>
                <SelectTrigger data-testid="select-gender-filter">
                  <SelectValue placeholder="Barchasi" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Barchasi</SelectItem>
                  <SelectItem value="Мужской">Erkak</SelectItem>
                  <SelectItem value="Женский">Ayol</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-end">
              <Button onClick={handleSearch} className="w-full" data-testid="button-search">
                <i className="fas fa-search mr-2"></i>Qidirish
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Students Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-700">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  To'liq ismi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Tug'ilgan sanasi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Jinsi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Sinfi
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  Harakatlar
                </th>
              </tr>
            </thead>
            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center">
                    <div className="loader mx-auto"></div>
                  </td>
                </tr>
              ) : data?.people.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-4 text-center text-gray-500 dark:text-gray-400">
                    O'quvchilar topilmadi
                  </td>
                </tr>
              ) : (
                data?.people.map((student) => (
                  <tr
                    key={student.id}
                    className="hover:bg-gray-50 dark:hover:bg-gray-700"
                    data-testid={`row-student-${student.id}`}
                  >
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {student.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="flex-shrink-0 h-10 w-10">
                          <div
                            className={`h-10 w-10 rounded-full flex items-center justify-center ${getAvatarColor(student.full_name)}`}
                          >
                            <span className="text-sm font-medium">
                              {getInitial(student.full_name)}
                            </span>
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">
                            {student.full_name}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                      {student.birth_date}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          student.gender === "Женский"
                            ? "bg-pink-100 dark:bg-pink-900/20 text-pink-800 dark:text-pink-400"
                            : "bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400"
                        }`}
                      >
                        {formatGender(student.gender)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">
                      {student.class}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => handleViewStudent(student.id)}
                        className="text-violet-600 dark:text-violet-400 hover:text-violet-900 dark:hover:text-violet-300 mr-3"
                        data-testid={`button-view-${student.id}`}
                      >
                        <i className="fas fa-eye"></i>
                      </button>
                      <button
                        className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-900 dark:hover:text-yellow-300"
                        data-testid={`button-edit-${student.id}`}
                      >
                        <i className="fas fa-edit"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {data && data.total > limit && (
          <div className="bg-white dark:bg-gray-800 px-4 py-3 border-t border-gray-200 dark:border-gray-700 sm:px-6">
            <div className="flex items-center justify-between">
              <div className="flex-1 flex justify-between sm:hidden">
                <Button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  variant="outline"
                  data-testid="button-prev-mobile"
                >
                  Oldingi
                </Button>
                <Button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  variant="outline"
                  data-testid="button-next-mobile"
                >
                  Keyingi
                </Button>
              </div>
              <div className="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-gray-700 dark:text-gray-300">
                    Ko'rsatilmoqda{" "}
                    <span className="font-medium">{offset + 1}</span> dan{" "}
                    <span className="font-medium">
                      {Math.min(offset + limit, data.total)}
                    </span>{" "}
                    gacha, jami <span className="font-medium">{data.total}</span> ta natija
                  </p>
                </div>
                <div>
                  <nav className="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
                    <Button
                      onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage === 1}
                      variant="outline"
                      size="sm"
                      data-testid="button-prev"
                    >
                      <i className="fas fa-chevron-left"></i>
                    </Button>
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const page = i + 1;
                      return (
                        <Button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          variant={currentPage === page ? "default" : "outline"}
                          size="sm"
                          data-testid={`button-page-${page}`}
                        >
                          {page}
                        </Button>
                      );
                    })}
                    <Button
                      onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                      disabled={currentPage === totalPages}
                      variant="outline"
                      size="sm"
                      data-testid="button-next"
                    >
                      <i className="fas fa-chevron-right"></i>
                    </Button>
                  </nav>
                </div>
              </div>
            </div>
          </div>
        )}
      </Card>

      <StudentModal
        isOpen={isModalOpen}
        onClose={closeModal}
        studentId={selectedStudentId}
      />
    </div>
  );
}
