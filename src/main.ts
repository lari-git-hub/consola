import "./style.css";

//console.log((120 - 18) / 6);

interface Grupo {
  nombre: string;
  año: number;
  activo: boolean;
  genero: string;
}

const grupoA: Grupo = {
  nombre: "The Beatles",
  año: 1960,
  activo: true,
  genero: "Pop Rock",
};

const grupoB: Grupo = {
  nombre: "Queen",
  año: 1970,
  activo: false,
  genero: "Rock",
};

const grupoC: Grupo = {
  nombre: "AC DC",
  año: 1973,
  activo: true,
  genero: "Hard Rock",
};

const grupoD: Grupo = {
  nombre: "Ludwig van Beethoven",
  año: 1770,
  activo: false,
  genero: "Clásica",
};

const grupoE: Grupo = {
  nombre: "The Rolling Stones",
  año: 1962,
  activo: true,
  genero: "Rock",
};

const estiloNombre = "font-weight: bold; font-size: 15px; color: green;";

console.log("%c" + grupoA.nombre, estiloNombre, grupoA.año, grupoA.activo, grupoA.genero);
console.log("%c" + grupoB.nombre, estiloNombre, grupoA.año, grupoA.activo, grupoA.genero);
console.log("%c" + grupoC.nombre, estiloNombre, grupoA.año, grupoA.activo, grupoA.genero);
console.log("%c" + grupoD.nombre, estiloNombre, grupoA.año, grupoA.activo, grupoA.genero);
console.log("%c" + grupoE.nombre, estiloNombre, grupoA.año, grupoA.activo, grupoA.genero);



