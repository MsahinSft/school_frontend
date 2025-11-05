Feature: Ogretmen Olusturma (Validation)
  Forma gecersiz veri girildiginde hata almalıyım.

  Scenario: İsim girmeden öğretmen eklemeye calisma
    Given Ana sayfadayim
    When "Öğretmen Ekle" butonuna tiklarim
    Then Sayfada "Lütfen bir isim giriniz" hata mesajini gormeliyim