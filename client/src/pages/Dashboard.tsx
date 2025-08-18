import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { SchoolStats } from "@shared/schema";

export default function Dashboard() {
  const { data: stats, isLoading } = useQuery<SchoolStats>({
    queryKey: ["/api/stats"],
  });

  const statsCards = [
    {
      title: "Jami O'quvchilar",
      value: stats?.totalStudents || 0,
      icon: "fas fa-user-graduate",
      color: "blue",
      testId: "card-total-students"
    },
    {
      title: "Siniflar Soni",
      value: stats?.totalClasses || 0,
      icon: "fas fa-users-class",
      color: "green",
      testId: "card-total-classes"
    },
    {
      title: "O'qituvchilar",
      value: stats?.totalTeachers || 0,
      icon: "fas fa-chalkboard-teacher",
      color: "yellow",
      testId: "card-total-teachers"
    },
    {
      title: "Bitiruvchilar",
      value: stats?.graduates || 0,
      icon: "fas fa-graduation-cap",
      color: "purple",
      testId: "card-graduates"
    },
  ];

  const getColorClasses = (color: string) => {
    const colorMap = {
      blue: "bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400",
      green: "bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400",
      yellow: "bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400",
      purple: "bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400",
    };
    return colorMap[color as keyof typeof colorMap] || colorMap.blue;
  };

  return (
    <div className="fade-in p-6">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
          Assalomu Alaykum
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Maktab boshqaruv tizimiga xush kelibsiz
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsCards.map((stat) => (
          <Card key={stat.title} className="shadow-sm" data-testid={stat.testId}>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className={`p-3 rounded-lg ${getColorClasses(stat.color)}`}>
                  <i className={stat.icon}></i>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                    {stat.title}
                  </p>
                  <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                    {isLoading ? "..." : stat.value.toLocaleString()}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Activity and Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>So'nggi Yangilanishlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-900 dark:text-white">
                    Ma'lumotlar bazasi SQLite ga ko'chirildi
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Hozirgina
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-900 dark:text-white">
                    API endpointlar yaratildi
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    5 daqiqa oldin
                  </p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-yellow-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm text-gray-900 dark:text-white">
                    React komponenti yangilandi
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    10 daqiqa oldin
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tezkor Harakatlar</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <Link href="/students">
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        data-testid="button-view-students">
                  <div className="flex items-center">
                    <i className="fas fa-user-plus text-violet-500 mr-3"></i>
                    <span className="text-gray-900 dark:text-white">
                      O'quvchilar ro'yxati
                    </span>
                  </div>
                </button>
              </Link>
              <Link href="/classes">
                <button className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        data-testid="button-view-classes">
                  <div className="flex items-center">
                    <i className="fas fa-list text-violet-500 mr-3"></i>
                    <span className="text-gray-900 dark:text-white">
                      Siniflar ro'yxati
                    </span>
                  </div>
                </button>
              </Link>
              <button className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                      data-testid="button-download-report">
                <div className="flex items-center">
                  <i className="fas fa-download text-violet-500 mr-3"></i>
                  <span className="text-gray-900 dark:text-white">
                    Hisobot yuklab olish
                  </span>
                </div>
              </button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
