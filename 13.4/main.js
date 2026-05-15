let input = prompt('Nhập vào một dãy số, cách nhau bởi dấu phẩy');

let arr = input.split(",");

let max = Number(arr[0]);

for(let i = 1; i < arr.length; i++){
    let currentNumbers = Number(arr[i]);
    if(currentNumbers > max ){
        max = currentNumbers;
    } 
}

alert("Kết quả lớn nhất là " + max);