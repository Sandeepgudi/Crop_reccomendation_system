document.addEventListener("DOMContentLoaded", function () {
  const cropData = [
    { name: "Apple", nitrogen: "65.00", phosphorus: "50.00", potassium: "45.00", temperature: "17.50", humidity: "70.00", pH: "6.50", rainfall: "201.00" },
    { name: "Banana", nitrogen: "80.00", phosphorus: "55.00", potassium: "60.00", temperature: "28.50", humidity: "85.25", pH: "6.40", rainfall: "305.00" },
    { name: "Barley", nitrogen: "68.75", phosphorus: "49.75", potassium: "34.75", temperature: "17.50", humidity: "58.75", pH: "6.20", rainfall: "245.00" },
    { name: "Black Gram", nitrogen: "28.25", phosphorus: "38.25", potassium: "28.25", temperature: "27.50", humidity: "75.25", pH: "6.70", rainfall: "120.50" },
    { name: "Brinjal", nitrogen: "55.25", phosphorus: "44.50", potassium: "44.50", temperature: "27.25", humidity: "75.25", pH: "6.60", rainfall: "221.25" },
    { name: "Cabbage", nitrogen: "55.25", phosphorus: "50.25", potassium: "45.25", temperature: "17.50", humidity: "75.25", pH: "6.50", rainfall: "221.25" },
    { name: "Capsicum", nitrogen: "50.25", phosphorus: "40.25", potassium: "40.25", temperature: "24.50", humidity: "70.25", pH: "6.50", rainfall: "211.25" },
    { name: "Carrot", nitrogen: "45.25", phosphorus: "39.75", potassium: "35.25", temperature: "18.50", humidity: "69.75", pH: "6.50", rainfall: "201.25" },
    { name: "Cauliflower", nitrogen: "60.25", phosphorus: "55.25", potassium: "50.25", temperature: "16.50", humidity: "70.50", pH: "6.40", rainfall: "211.25" },
    { name: "Chickpea", nitrogen: "25.50", phosphorus: "40.25", potassium: "30.50", temperature: "22.50", humidity: "55.75", pH: "7.00", rainfall: "151.25" },
    { name: "Grapes", nitrogen: "60.25", phosphorus: "40.25", potassium: "45.25", temperature: "22.50", humidity: "70.25", pH: "6.40", rainfall: "221.25" },
    { name: "Green Gram", nitrogen: "30.25", phosphorus: "35.25", potassium: "25.00", temperature: "28.50", humidity: "70.25", pH: "6.70", rainfall: "108.00" },
    { name: "Groundnut", nitrogen: "55.25", phosphorus: "40.25", potassium: "45.25", temperature: "26.50", humidity: "70.25", pH: "6.30", rainfall: "251.25" },
    { name: "Lentil", nitrogen: "30.25", phosphorus: "45.25", potassium: "35.00", temperature: "19.50", humidity: "58.75", pH: "6.80", rainfall: "141.25" },
    { name: "Maize", nitrogen: "78.75", phosphorus: "53.75", potassium: "39.75", temperature: "27.50", humidity: "68.75", pH: "6.30", rainfall: "175.00" },
    { name: "Mango", nitrogen: "70.25", phosphorus: "50.25", potassium: "50.25", temperature: "30.50", humidity: "75.25", pH: "6.50", rainfall: "251.25" },
    { name: "Millet", nitrogen: "59.75", phosphorus: "39.75", potassium: "29.75", temperature: "28.50", humidity: "52.75", pH: "6.00", rainfall: "221.25" },
    { name: "Mung Bean", nitrogen: "30.25", phosphorus: "35.25", potassium: "25.00", temperature: "28.50", humidity: "70.25", pH: "6.70", rainfall: "108.00" },
    { name: "Muskmelon", nitrogen: "50.25", phosphorus: "28.25", potassium: "27.25", temperature: "28.25", humidity: "55.50", pH: "6.30", rainfall: "236.25" },
    { name: "Mustard", nitrogen: "45.25", phosphorus: "34.25", potassium: "29.50", temperature: "18.50", humidity: "65.25", pH: "6.10", rainfall: "221.25" },
    { name: "Onion", nitrogen: "50.25", phosphorus: "44.50", potassium: "40.25", temperature: "22.50", humidity: "64.25", pH: "6.40", rainfall: "181.25" },
    { name: "Orange", nitrogen: "59.50", phosphorus: "45.25", potassium: "39.50", temperature: "22.50", humidity: "75.25", pH: "6.20", rainfall: "221.25" },
    { name: "Papaya", nitrogen: "55.25", phosphorus: "40.25", potassium: "40.25", temperature: "26.50", humidity: "80.25", pH: "6.30", rainfall: "231.25" },
    { name: "Pigeon Pea", nitrogen: "35.50", phosphorus: "40.25", potassium: "30.50", temperature: "26.50", humidity: "65.25", pH: "6.80", rainfall: "121.25" },
    { name: "Pomegranate", nitrogen: "50.25", phosphorus: "34.50", potassium: "34.50", temperature: "24.25", humidity: "63.75", pH: "6.60", rainfall: "201.25" },
    { name: "Potato", nitrogen: "80.25", phosphorus: "60.25", potassium: "70.50", temperature: "18.50", humidity: "79.00", pH: "5.80", rainfall: "298.75" },
    { name: "Rice", nitrogen: "89.50", phosphorus: "42.50", potassium: "42.50", temperature: "25.50", humidity: "81.25", pH: "6.50", rainfall: "215.00" },
    { name: "Soybean", nitrogen: "60.25", phosphorus: "46.25", potassium: "50.25", temperature: "24.50", humidity: "75.25", pH: "6.40", rainfall: "261.25" },
    { name: "Spinach", nitrogen: "40.25", phosphorus: "35.25", potassium: "30.25", temperature: "17.50", humidity: "80.25", pH: "6.80", rainfall: "251.25" },
    { name: "Sunflower", nitrogen: "50.25", phosphorus: "35.25", potassium: "40.25", temperature: "25.50", humidity: "65.25", pH: "6.50", rainfall: "241.25" },
    { name: "Tomato", nitrogen: "60.25", phosphorus: "50.25", potassium: "50.25", temperature: "26.25", humidity: "75.25", pH: "6.50", rainfall: "201.25" },
    { name: "Wheat", nitrogen: "89.50", phosphorus: "58.75", potassium: "39.75", temperature: "20.25", humidity: "65.75", pH: "6.50", rainfall: "297.50" },
  ];

  const tableBody = document
    .getElementById("crop-table")
    .getElementsByTagName("tbody")[0];
  cropData.forEach((crop) => {
    let row = tableBody.insertRow();
    Object.values(crop).forEach((text) => {
      let cell = row.insertCell();
      cell.appendChild(document.createTextNode(text));
    });
  });
});
