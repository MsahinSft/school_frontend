Feature: Ogretmen Olusturma
  Scenario: Basarili bir sekilde yeni ogretmen ekleme
    Given Ana sayfada sahte ogretmen listesi yuklenmis
    When "Yeni Öğretmen Adı" YENI alanına "Ali Veli" yazarim
    And "Öğretmen Ekle" butonuna tiklarim
    Then "Ali Veli" ismini öğretmen listesinde gormeliyim