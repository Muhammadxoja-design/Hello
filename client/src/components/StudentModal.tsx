import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import type { Person } from "@shared/schema";

interface StudentModalProps {
  isOpen: boolean;
  onClose: () => void;
  studentId: number | null;
}

export default function StudentModal({ isOpen, onClose, studentId }: StudentModalProps) {
  const { data: student, isLoading } = useQuery<Person>({
    queryKey: ["/api/people", studentId],
    enabled: !!studentId && isOpen,
  });

  const formatGender = (gender: string) => {
    return gender === "Мужской" ? "Erkak" : "Ayol";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>O'quvchi ma'lumotlari</DialogTitle>
        </DialogHeader>

        {isLoading ? (
          <div className="flex items-center justify-center py-8">
            <div className="loader"></div>
          </div>
        ) : student ? (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Shaxsiy ma'lumotlar
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">ID</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-id">
                      {student.id}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">To'liq ismi</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-name">
                      {student.full_name}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">Tug'ilgan sanasi</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-birthdate">
                      {student.birth_date}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">Jinsi</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-gender">
                      {formatGender(student.gender)}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">Millati</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-nationality">
                      {student.nationality}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">Fuqaroligi</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-citizenship">
                      {student.citizenship}
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Hujjat ma'lumotlari
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">PINFL</label>
                    <p className="text-sm text-gray-900 dark:text-white font-mono" data-testid="text-student-pinfl">
                      {student.pinfl}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">Hujjat turi</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-document-type">
                      {student.document_type}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">Hujjat seriyasi</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-document-series">
                      {student.document_series}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">Hujjat raqami</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-document-number">
                      {student.document_number}
                    </p>
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 dark:text-gray-400">Kim tomonidan berilgan</label>
                    <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-issued-by">
                      {student.issued_by}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Ta'lim ma'lumotlari
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400">Tashkilot</label>
                  <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-organization">
                    {student.organization}
                  </p>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400">Sinfi</label>
                  <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-class">
                    {student.class}
                  </p>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400">Viloyat</label>
                  <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-region">
                    {student.org_region}
                  </p>
                </div>
                <div>
                  <label className="block text-xs text-gray-500 dark:text-gray-400">Tuman</label>
                  <p className="text-sm text-gray-900 dark:text-white" data-testid="text-student-district">
                    {student.org_district}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <Button variant="outline" onClick={onClose} data-testid="button-close-modal">
                Yopish
              </Button>
              <Button data-testid="button-edit-student">Tahrirlash</Button>
            </div>
          </div>
        ) : (
          <div className="p-6 text-center">
            <p className="text-gray-600 dark:text-gray-400">O'quvchi ma'lumotlari topilmadi</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
