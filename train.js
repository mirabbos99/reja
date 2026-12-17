
// TASK - F

function findDoublers(str) {
    return new Set(str).size !== str.length;
}

console.log(findDoublers("hello"));
console.log(findDoublers("world"));

// TASK - D
// 1-usul
// function check(a, b) {
//   if (a.length !== b.length) return false;
//   return a.split("").sort().join("") === b.split("").sort().join("");
// }
// console.log(check("mitgroup", "gmtiprou"))
// // 2-usul
// function checkContent(a, b) {
//   if (a.length !== b.length) return false;
//   const count = {};
//   for (let char of a) {
//     count[char] = (count[char] || 0) + 1;
//   }
//   for (let char of b) {
//     if (!count[char]) return false;
//     count[char]--;
//   }
//   return true;
// }
// console.log(checkContent("hello", "olleh"))

// TASK-C

// Shop nomli class tuzing, va bu class 3 xill parametr qabul qilsin.
// Hamda classning quyidagdek 3'ta metodi bo'lsin:

// 1) qoldiq
// 2) sotish
// 3) qabul

// Har bir metod ishga tushgan vaqtda log qilinsin

// MASALAN:
// const shop = new Shop(4, 5, 2)

// shop.qoldiq();
// natija qaytishi kerak: Hozir 20: 40'da 4'ta non, 5'ta lag'mon va 2'ta cola mavjud

// shop.sotish("non", 3); & shop.qabul("cola", 4); & shop.qoldiq();
// Natija qaytishi kerak: Hozir 20:50da 1ta non, 5ta lag'mon va 6ta cola mavjud!

// const moment = require("moment");

// class Shop {
//   constructor(non, lagmon, cola) {
//     this.non = non;
//     this.lagmon = lagmon;
//     this.cola = cola;
//   }

//   qoldiq() {
//     const time = moment().format("HH:mm");
//     console.log(
//       `Hozir ${time}da ${this.non}ta non, ${this.lagmon}ta lag'mon va ${this.cola}ta cola mavjud!`
//     );
//   }

//   sotish(mahsulot, soni) {
//     const time = moment().format("HH:mm");
//     if (mahsulot === "non") {
//       if (this.non >= soni) {
//         this.non -= soni;
//         console.log(`Hozir ${time}da ${soni}ta non sotildi.`);
//       } else {
//         console.log(`Hozir ${time}da yetarli non mavjud emas!`);
//       }
//     } else if (mahsulot === "lag'mon") {
//       if (this.lagmon >= soni) {
//         this.lagmon -= soni;
//         console.log(`Hozir ${time}da ${soni}ta lag'mon sotildi.`);
//       } else {
//         console.log(`Hozir ${time}da yetarli lag'mon mavjud emas!`);
//       }
//     } else if (mahsulot === "cola") {
//       if (this.cola >= soni) {
//         this.cola -= soni;
//         console.log(`Hozir ${time}da ${soni}ta cola sotildi.`);
//       } else {
//         console.log(`Hozir ${time}da yetarli cola mavjud emas!`);
//       }
//     } else {
//       console.log(`Hozir ${time}da bunday mahsulot topilmadi!`);
//     }
//   }

//   qabul(mahsulot, soni) {
//     const time = moment().format("HH:mm");
//     if (mahsulot === "non") {
//       this.non += soni;
//       console.log(`Hozir ${time}da ${soni}ta non qabul qilindi.`);
//     } else if (mahsulot === "lag'mon") {
//       this.lagmon += soni;
//       console.log(`Hozir ${time}da ${soni}ta lag'mon qabul qilindi.`);
//     } else if (mahsulot === "cola") {
//       this.cola += soni;
//       console.log(`Hozir ${time}da ${soni}ta cola qabul qilindi.`);
//     } else {
//       console.log(`Hozir ${time}da bunday mahsulot mavjud emas!`);
//     }
//   }
// }

// const shop = new Shop(4, 5, 2);

// shop.qoldiq();
// shop.sotish("non", 3);
// shop.qabul("cola", 4);
// shop.qoldiq();


// TASK B

// Shunday, function tuzingki, bu function yagona parametrga ega bo'lib
// string tarkibidagi sonlar miqdorini qaytarsin

// Masalan: countDigits("ad2a54y79wet0sfgb9")
// Yuqoridagi string tarkibida 7 dona raqam qatnashganligi uchun, natija 7 qaytadi
// function countDigits(items) {
//   let count = 0;

//   for (const item of items) {
//     // Har bir argumentni stringga aylantirib, ichidagi belgilarni tekshiramiz
//     for (const char of String(item)) {
//       if (char >= "0" && char <= "9") {
//         count++;
//       }
//     }
//   }

//   return count;
// }

// console.log(countDigits("ad2a54y79wet0sfgb9"));


// TASK -1
// Harf sifatida kiritilgan birinchi parametr,
// kiritilgan ikkinchi parametr tarkibida nechta ekanligini qaytaruvchi
// Funktsiya tuzing

// Masalan: countLetter("e", "engineer")
// 'engineer' so'zi tarkibida 'e' harfi 3 marotaba takrorlanganligi uchun
// 3 sonini qaytaradi

// function countLetter(letter, word) {
//   let count = 0;
//   for (const item of word) {
//     if (item === letter) {
//       count++;
//     }
//   }
//   return count;
// }
// console.log("harf:", countLetter("e", "engineer"));

// console.log("Jack Ma maslahatlari");
// const list = [
//   "yaxshi talaba bo'ling",
//   "to'g'ri boshliq tanlang va ko'proq xato qiling",
//   "o'zingiz uchun ishlashni boshlang",
//   "siz kuchli bo'lgan narsalarni qiling",
//   "yoshlarga investitsiya qiling",
//   "endi dam oling, foydasi yo'q endi(By Martin)",
// "men 100 ga 1 100 2 odamman ",
// ];
// // asyn-await
// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return new Promise((resolve, reject) => {
//       setTimeout(function () {
//         resolve(list[5]);
//       }, 1000);
//     });
//   }
// }
// async function run() {
//   let javob = await maslahatBering(20);
//   console.log(javob);
//   javob = await maslahatBering(31);
//   console.log(javob);
//   javob = await maslahatBering(41);
//   console.log(javob);
//   javob = await maslahatBering(51);
//   console.log(javob);
//   javob = await maslahatBering(61);
//   console.log(javob);
// }
// run();
//Asych callback
// async function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) return list[1];
//   else if (a > 30 && a <= 40) return list[2];
//   else if (a > 40 && a <= 50) return list[3];
//   else if (a > 50 && a <= 60) return list[4];
//   else {
//     return list[5];
//     // setTimeout(function () {
//     //   callback(null, list[5]);
//     // }, 1000);
//   }
// }
// console.log("passed here 0");
// maslahatBering(20)
//   .then((data) => {
//     console.log("javob:", data);
//     maslahatBering(30)
//       .then((data) => {
//         console.log("javob:", data);
//         maslahatBering(40)
//           .then((data) => {
//             console.log("javob:", data);
//           })
//           .catch((err) => {
//             console.log("ERROR:", err);
//           });
//       })
//       .catch((err) => {
//         console.log("ERROR:", err);
//       });
//   })
//   .catch((err) => {
//     console.log("ERROR:", err);
//   });

// console.log("passed here 1");

// Callback function
// function maslahatBering(a) {
//   if (typeof a !== "number") throw new Error("insert a number");
//   else if (a <= 20) return list[0];
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     return list[5];
//     // setTimeout(function () {
//     //   callback(null, list[5]);
//     // }, 1000);
//   }
// function maslahatBering(a, callback) {
//   if (typeof a !== "number") callback("insert a number", null);
//   else if (a <= 20) callback(null, list[0]);
//   else if (a > 20 && a <= 30) callback(null, list[1]);
//   else if (a > 30 && a <= 40) callback(null, list[2]);
//   else if (a > 40 && a <= 50) callback(null, list[3]);
//   else if (a > 50 && a <= 60) callback(null, list[4]);
//   else {
//     setTimeout(function () {
//       callback(null, list[5]);
//     }, 1000);
//   }
// }
// console.log("passed here 0");
// maslahatBering(65, (err, data) => {
//   if (err) console.log("ERROR:", err);
//   else {
//     console.log("javob:", data);
//   }
// });
// console.log("passed here 1");
