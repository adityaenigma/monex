import { countries } from './countries.js';

let fromSelect = document.querySelector('.from select');
let fromFFlag = document.querySelector('.from img');
let toSelect = document.querySelector('.to select');
let toFFlag = document.querySelector('.to img');

fromSelect.innerHTML = "";
toSelect.innerHTML = "";

// 1️ Dropdown fill karo
for (let code in countries) {
 let data = countries[code];

 fromSelect.innerHTML += `
    <option value="${code}">${data.country} -  ${data.currency}</option>
  `;

 toSelect.innerHTML += `
    <option value="${code}">  ${data.country} - ${data.currency}</option>
  `;
}

// 2️ Default values set karo
fromSelect.value = "US";
toSelect.value = "IN";

// 3️ Initial flags set karo
fromFFlag.src = getFlag(countries[fromSelect.value].flag);
toFFlag.src = getFlag(countries[toSelect.value].flag);

// 4️ Change pe flag update
fromSelect.addEventListener("change", () => {
 fromFFlag.src = getFlag(countries[fromSelect.value].flag);
});

toSelect.addEventListener("change", () => {
 toFFlag.src = getFlag(countries[toSelect.value].flag);
});

// 5️ Flag helper
function getFlag(flag) {
 return `https://www.worldometers.info/img/flags/${flag}-flag.gif`;
}

// 6️ Conversion logic
let convertBtn = document.querySelector("#convertBtn");
convertBtn.addEventListener("click", () => {
 let amount = Number(document.querySelector("#amount").value);
 if (amount <= 0) {
  Swal.fire({
   icon: "warning",
   title: "Invalid Amount",
   text: "Amount must be greater than 0",
   confirmButtonText: "Okay",
   backdrop: `
      rgba(0,0,0,0.4)
      backdrop-filter: blur(6px)
    `,
   customClass: {
    popup: "glass-alert",
    confirmButton: "glass-btn",
   },
   buttonsStyling: false,
  });
  return;
 }
 let fromCurrencyCode = countries[fromSelect.value].currency;
 let toCurrencyCode = countries[toSelect.value].currency;
 const convertedAmountSection = document.querySelector("#convertedAmount");
 convertedAmountSection.innerHTML = `
     <div class="flex flex-col items-center justify-center py-12">
       <!-- Loader -->
       <div class="relative h-10 w-10">
         <div class="absolute inset-0 rounded-full border-2 border-indigo-200/30"></div>
         <div class="absolute inset-0 rounded-full border-2 border-indigo-500 border-t-transparent animate-spin"></div>
       </div>

       <!-- Text -->
       <p class="mt-4 text-xs tracking-widest uppercase text-indigo-400 animate-pulse">
         Converting
       </p>
     </div>
`;
 fetch("https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_gftLDeaFc7EnpPAU3Mf0Rp8EFhpL7IiwWHLkECOt")
  .then(res => res.json())
  .then(data => {
   let rate = data.data;

   let fromRate = rate[fromCurrencyCode];
   let toRate = rate[toCurrencyCode];


   let convertedAmountSection = document.querySelector("#convertedAmount");
   let convertedAmount = (amount / fromRate) * toRate;

   convertedAmountSection.innerHTML = `
             <p
            class="text-[60px] md:text-[90px] leading-none font-extrabold text-white tracking-tighter drop-shadow-2xl"
          >
            ${convertedAmount.toFixed(2)}
          </p>
          <p class="text-2xl font-semibold text-indigo-300 mt-4">
            ${countries[toSelect.value].currency} (${toSelect.value})
          </p>
   `;

   let exchangeRateSection = document.querySelector("#exchange-rate");
   exchangeRateSection.innerHTML = `
             <span class="text-gray-500 font-medium">Exchange Rate</span>
             <span class="text-white font-bold">1 ${fromCurrencyCode} = ${(toRate / fromRate).toFixed(4)} ${toCurrencyCode}</span>
   `;


   if (isNaN(convertedAmount)) {
    convertedAmountSection.innerHTML = `<p class="text-red-500 font-medium">Conversion Failed. Please try again.</p>`;
    exchangeRateSection.innerHTML = `
             <span class="text-gray-500 font-medium">Exchange Rate</span>
             <span class="text-red-500 font-bold">Something went wrong</span>
   `;

   }
  })
  .catch(err => console.error(err));
});
// 7️ Live time update
function updateLiveTime() {
 const now = new Date();

 const date = now.toLocaleDateString("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
 });

 const time = now.toLocaleTimeString("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: true,
 });

 console.log(`${date} • ${time}`);
 document.getElementById("liveTime").innerHTML =
  `${date} • ${time}`;
}

updateLiveTime();
setInterval(updateLiveTime, 1000);

