const form = document.getElementById("form");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const weight = document.getElementById('weight').value;
    const height = document.getElementById('height').value;

    const bmi = (weight / (height * height)).toFixed(2);

    const value = document.getElementById('value');
    let description = '';

    value.classList.add('attention');

    document.getElementById("info").classList.remove('hidden');

    if (bmi < 18.5) {
        description = 'Be careful! you are underweight!';
    } else if (bmi > 18.5 && bmi <= 25) {
        description = 'Voce esta com peso ideal!';
        value.classList.remove('attention');
        value.classList.add('normal');
    } else if (bmi > 25 && bmi <= 30) {
        description = 'Cuidado! voce esta com sobrepeso!';
    } else if (bmi > 30 && bmi <= 35) {
        description = 'Cuidado! voce esta com obesidade moderada!';
    } else if (bmi > 35 && bmi <= 40) {
        description = 'Cuidado! voce esta com obesidade severa!';
    } else {
        description = 'Cuidado voce esta com obsidade morbida'
    }

    value.textContent = bmi.replace('.', ',')
    document.getElementById('description').textContent = description;
});