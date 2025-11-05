Feature: Ogretmen Silme
  Bir ogretmeni listeden silebilmeliyim.

  Scenario: Basarili bir sekilde ogretmen silme
    Given Ana sayfada "Ayşe Yılmaz" (id: 1) listelenmis
    When "Ayşe Yılmaz" satırındaki "Sil" SILME butonuna tiklarim
    Then "Ayşe Yılmaz" ismi listede gorunmemelidir