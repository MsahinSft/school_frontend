Feature: Ogretmen Guncelleme
  Scenario: Basarili bir sekilde ogretmen guncelleme
    Given Ana sayfada "Ayşe Yılmaz" (id: 1) listelenmis
    When "Ayşe Yılmaz" satırındaki "Düzenle" DUZENLEME butonuna tiklarim
    And "Düzenleme" DUZENLEME alanına "Ayşe GUNCEL" yazarim
    And "Kaydet" KAYDET butonuna tiklarim
    Then "Ayşe GÜNCEL" ismi GUNCELLEME testinde gorunmelidir
    And "Ayşe Yılmaz" ismi GUNCELLEME testinde gorunmemelidir