/*
Kullanıcı Seçimine Göre Filtreleme (for of ile)

Boş bir sayı dizisi oluşturunuz.

Kullanıcıdan prompt ile:

    Kaç adet sayı girmek istediğini alınız
    Girilen sayı kadar:
    Her seferinde bir sayı alarak diziye ekleyiniz
    Daha sonra kullanıcıdan:
    "pozitif" veya "negatif" bilgisini alınız

for…of kullanarak:

Seçime uygun sayıları console'a yazdırınız
*/

let numbers = [];
let userGettingNumber = Number(prompt("Kaç Adet Sayı Gireceksiniz?"));

for (let i = 0; i < userGettingNumber; i++) {
  let number = Number(prompt((i + 1) + ". Sayıyı Giriniz"));
  numbers.push(number);
}

let userGettingData = prompt("Yazdırılmasını İstediğiniz Sayıları Belirtin (Pozitif / Negatif)");
for (number of numbers) {
  if (number < 0 && userGettingData === "negatif") {
    console.log(`Negatif Sayılar ${number}`);
  }
  if (number > 0 && userGettingData === "pozitif") {
    console.log(`Pozitif Sayılar ${number}`);
  }
}