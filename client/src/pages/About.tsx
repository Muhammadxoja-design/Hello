import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function About() {
  return (
    <div className="fade-in p-6">
      <div className="max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">
              1-sonli umumiy o'rta ta'lim maktabi haqida
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                {/* School image */}
                <img
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=600"
                  alt="School building"
                  className="rounded-lg w-full h-64 object-cover mb-6"
                />

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Maktab haqida
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Bizning maktabimiz Farg'ona viloyati Oltiariq tumanida joylashgan bo'lib,
                      2008-yildan beri faoliyat yuritmoqda. Maktab zamonaviy ta'lim usullari
                      va texnologiyalar bilan jihozlangan.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Missiyamiz
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      Har bir o'quvchining shaxsiy qobiliyatlarini rivojlantirish va
                      ularga sifatli ta'lim berish orqali jamiyat uchun foydali
                      fuqarolar tarbiyalash.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Maktab statistikasi
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-gray-700 dark:text-gray-300">O'quvchilar soni:</span>
                      <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-student-count">
                        1,245 nafar
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-gray-700 dark:text-gray-300">O'qituvchilar soni:</span>
                      <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-teacher-count">
                        89 nafar
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-gray-700 dark:text-gray-300">Siniflar soni:</span>
                      <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-class-count">
                        48 ta
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-gray-700 dark:text-gray-300">Ta'sis yili:</span>
                      <span className="font-semibold text-gray-900 dark:text-white" data-testid="text-founding-year">
                        2008-yil
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Manzil va aloqa
                  </h3>
                  <div className="space-y-2">
                    <p className="text-gray-600 dark:text-gray-400" data-testid="text-address">
                      <i className="fas fa-map-marker-alt mr-2 text-violet-500"></i>
                      Farg'ona viloyati, Oltiariq tumani
                    </p>
                    <p className="text-gray-600 dark:text-gray-400" data-testid="text-inn">
                      <i className="fas fa-id-card mr-2 text-violet-500"></i>
                      INN: 300454581
                    </p>
                    <a
                      href="https://t.me/m_kimyonazarov"
                      target="_blank"
                      className="text-violet-500 hover:text-violet-600"
                      data-testid="link-admin-telegram"
                    >
                      <i className="fab fa-telegram mr-2"></i>
                      Administrator bilan bog'lanish
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
