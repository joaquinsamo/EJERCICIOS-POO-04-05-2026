// Clase base
class Animal {
    nombre: string;

    constructor(nombre: string) {
        this.nombre = nombre;
    }

    hacerSonido(): void {
        console.log("El animal hace un sonido");
    }
}

// Clase hija
class Perro extends Animal {

    constructor(nombre: string) {
        super(nombre);
    }

    hacerSonido(): void {
        console.log("Guau guau");
    }
}

// Uso
const perro1 = new Perro("Firulais");

console.log(perro1.nombre);
perro1.hacerSonido();