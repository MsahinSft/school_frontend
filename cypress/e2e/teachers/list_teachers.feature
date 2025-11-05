Feature: Ogretmenleri Listeleme
  Ogrenci veya yonetici olarak, ana sayfaya geldigimde
  sistemdeki tum ogretmenleri gorebilmeliyim.

  Scenario: Ana sayfa ogretmen listesini gosterir
    Given Backend API'sinde kayitli ogretmenler var
    When Ana sayfayi ziyaret ederim
    Then Sayfada "Ayşe Yılmaz" ismini gormeliyim
    And Sayfada "Mehmet Öztürk" ismini gormeliyim