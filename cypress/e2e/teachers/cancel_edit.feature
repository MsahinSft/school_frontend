Feature: Guncellemeyi Iptal Etme
  Scenario: Duzenlemeyi iptal etme
    Given Ana sayfada "Ayşe Yılmaz" (id: 1) listelenmis
    When "Ayşe Yılmaz" satırındaki "Düzenle" DUZENLEME butonuna tiklarim
    And "Düzenleme" DUZENLEME alanına "Bu İsim Kaybolacak" yazarim
    And "İptal" IPTAL butonuna tiklarim
    Then "Ayşe Yılmaz" ismi IPTAL testinde gorunmelidir
    And "Bu İsim Kaybolacak" ismi IPTAL testinde gorunmemelidir