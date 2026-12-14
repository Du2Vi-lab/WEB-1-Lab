// ---------- Задание 1 ----------//
// Написать функцию pickPropArray, которая принимает 2 аргумента - 
// массив с объектами и свойство объекта. 
// На выходе должен получиться массив со значениями объектов 
// по заданному свойству, если такое свойство есть в этом объекте
console.log("---------- Задани 1 ----------")
function pickPropArray(array, prop)
{
    const res = [];
    for(let i=0; i<array.length; i++)
    {
        if(array[i].hasOwnProperty(prop))
        {
            res.push(array[i][prop])
        }
    }
    return res;
}

const students = [
   { name: 'Павел', age: 20 },
   { name: 'Иван', age: 20 },
   { name: 'Эдем', age: 20 },
   { name: 'Денис', age: 20 },
   { name: 'Виктория', age: 20 },
   { age: 40 },
]

const result = pickPropArray(students, 'name')

console.log(result) 
// [ 'Павел', 'Иван', 'Эдем', 'Денис', 'Виктория' ]




// ---------- Задание 2 ----------//
// Написать функцию createCounter, которая при вызове создает функцию, 
// изменяющую локальную переменную count, к которой нет доступа вне функции. 
// То есть мы не можем получить доступ к самой count. 
// Также при вызове созданной функции необходимо 
// выводить в консоль значение локальной переменной.
console.log("---------- Задани 2 ----------")
function createCounter() 
{
  let count = 0;

  return function () 
  {
    count += 1;
    console.log(count);
  }
}

const counter1 = createCounter()
counter1() // 1
counter1() // 2

const counter2 = createCounter()
counter2() // 1
counter2() // 2



// ---------- Задание 3 ----------//
// Напишите функцию spinWords, которая принимает строку из одного или 
// нескольких слов и возвращает ту же строку, 
// но с перевернутыми словами из пяти или более букв.
console.log("---------- Задани 3 ----------")
function spinWords(string)
{
    const res = [];

    // Разрезаем строку на массив отдельных слов по пробелу (' ')
    const words = string.split(' ');
    for (let i = 0; i < words.length; i++) 
    {   
        if (words[i].length >= 5) 
        {
            // 1. split('') — разбиваем слово на массив букв: ['П','р','и','в','е','т']
            // 2. reverse() — переворачиваем массив задом наперед: ['т','е','в','и','р','П']
            // 3. join('') — склеиваем буквы обратно в слово: 'тевирП'
            res.push(words[i].split('').reverse().join(''));
        } 
        else res.push(words[i]);
    }
    
    return res.join(' ');
}

const result1 = spinWords( "Привет от Legacy" )
console.log(result1) // тевирП от ycageL

const result2 = spinWords( "This is a test" )
console.log(result2) // This is a test



// ---------- Задание 4 ----------//
// Напишите функцию, которая принимает массив целый чисел 
// nums и целое число target и возвращает индексы двух 
// чисел так, чтобы они составляли в сумме target

// Вход: nums = [2,7,11,15], target = 9
//Вывод: [0,1]
// Объяснение: Поскольку nums[0] + nums[1] == 9, мы возвращаем [0, 1].
console.log("---------- Задани 4 ----------")

const nums = [2,7,11,15], target = 9
function task4(nums, target) 
{
    for(let i = 0; i < nums.length; i++)
    {
        for(let j = i+1; j < nums.length; j++)
        {
            // Проверяем, равна ли сумма этих двух чисел искомому target
            if(nums[i]+nums[j] === target) return [i,j];
        }
    }
    return [];
}
console.log(task4(nums, target)) // [0,1]

// ---------- Задание 5 ----------//
// Напишите функцию, которая находит самую длинную строку общего префикса среди массива строк. Если общего префикса нет, то вернуть пустую строку “”.
// Префикс - это сочетание из минимум 2-ух букв 

// Ввод: strs = ["цветок","поток","хлопок"]
// Вывод: "ок"

// Ввод: strs = ["собака","гоночная машина","машина"]
// Вывод: ""
console.log("---------- Задани 5 ----------")
function task5(strs) 
{
    if(strs.length === 0) return "";

    let lasLetrs = strs[0]

    for(let i = 0; i < strs.length; i++)
    {
        while(!strs[i].endsWith(lasLetrs))
        {
            lasLetrs = lasLetrs.slice(1);
        }
        if (lasLetrs ==="") return ""
    }

    if(lasLetrs.length >= 2) return lasLetrs
    else return "";
}

console.log(task5(["цветок","поток","хлопок"])) // "ок"
console.log(task5(["собака","гоночная машина","машина"])) // ""