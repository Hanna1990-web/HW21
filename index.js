//Задание 1//

const movie = {
  title: `Inception`,
  director: `Christopher Nolan`,
  year: 2010,
  details: {
    genre: `Sci-Fi`,
    duration: 148,
    rating: 8.8,
  },
};
const { title, director: directorName, year } = movie;
const {
  details: { genre, rating },
} = movie;
const { country = `Unknown` } = movie;

console.log(title);
console.log(directorName);
console.log(year);
console.log(genre);
console.log(rating);
console.log(country);

//Задание 2//
const frontend = [`HTML`, `CSS`, `JavaScript`];
const backend = [`Node.js`, `Express`, `MongoDB`];

const frontendCopy = [...frontend];
console.log(frontendCopy);

const fullStack = [...frontend, ...backend];
console.log(fullStack);

const technologies = [`Git`, ...fullStack, `Docker`];
console.log(technologies);

frontend.push(...backend);
console.log(frontend);

//Задание 3//

const order = {
    id: 105,
    customer: `Olha`,
    product: `Laptop`,
    price: 1200,
    discount: 100,
    status: `completed`,
    delivery: `Nova Poshta`,
};

const { id, customer, product, ...additionalInfo } = order;

console.log(id);
console.log(customer);
console.log(product);
console.log(additionalInfo);

function calculateTotal(...numbers) {
    return numbers.reduce((sum, number) => sum + number, 0);
}

console.log(calculateTotal(10, 20));
console.log(calculateTotal(10, 20, 30));
console.log(calculateTotal(5, 10, 15, 20));
console.log(calculateTotal());

//Задание 4//

const calculateDiscount = (price, discount) => {
    return price - (price * discount) / 100;
};

console.log(calculateDiscount(1000, 10));
console.log(calculateDiscount(2000, 20));
console.log(calculateDiscount(500, 15));

const getInitials = (firstName, lastName) => {
    return firstName[0].toUpperCase() + lastName[0].toUpperCase();
};

console.log(getInitials(`Anna`, `Levytska`));
console.log(getInitials(`Olha`,`Ivanova`));
console.log(getInitials(`John`, `Smith`));

const createUser = (name, age, city) => {
    return{
        name,
        age,
        city,
    };
};

console.log(createUser(`Anna`, 36, `Odessa`));
console.log(createUser(`Olha`, 25, `Kyiv`));
console.log(createUser(`John`, 30, `Boston`));

//Задание 5//

function checkTemperature(temperature, onHot, onCold) {
    if (temperature >= 25) {
        onHot();
    } else {
        onCold();
    }
}

function showHotMessage() {
    console.log(`Сьогодні спекотно!`);
}

function showColdMessage() {
    console.log(`Сьогодні прохолодно!`);
}

checkTemperature(30, showHotMessage, showColdMessage);
checkTemperature(15, showHotMessage, showColdMessage);
checkTemperature(25, showHotMessage, showColdMessage);

checkTemperature(
35,
function () {
    console.log(`Сьогодні спекотно!`);
},
function () {
    console.log(`Сьогодні прохолодно`);
}
);

checkTemperature(
    10,
    function () {
        console.log(`Сьогодні спекотно!`);
    },
    function () {
        console.log(`Сьогодні проходолно!`);
    }
);
