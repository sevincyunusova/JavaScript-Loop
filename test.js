// // let num= Number(prompt("Ikireqemli eded daxil edin :"));
// //         while (num < 100) {
// //             num += 7;
// //         }
// //         console.log(num);
// <!DOCTYPE html>
// <html lang="en">
//     <head>
//         <meta charset="UTF-8">
//         <title>Document</title>
//         <style>
//             body { text-align: center;}
//         </style>
//     </head>
//     <body>
//         <h1 id="msj">0-100 arası bir say tut</h1>
//         <input id="n" type="number" min="0" max="100" />
//         <button onclick="play()">Ok</button>

//         <script>
//             const msj = document.getElementById('msj')
//             const n = document.getElementById('n')
//             const x = Math.round(Math.random() * 100)
//             let cehd = 0

//             function play() {
//                 cehd++
//                 if(n.value < x) msj.innerHTML = `Cəhd ${cehd}: Əskikdir. Bir daha sına`
//                 else if(n.value > x) msj.innerHTML = `Cəhd ${cehd}: Artıqdır. Bir daha sına`
//                 else msj.innerHTML = `Təbriklər.  ${cehd} cəhddən tapdın`
//             }
//         </script>
//     </body>
// </html>