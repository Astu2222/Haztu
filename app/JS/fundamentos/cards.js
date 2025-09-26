const cards = [
// ===================== BASICO 1-200 =====================
{
id: 1,
name: "1. Variables en JS",
description: "Cómo declarar variables usando let, const y var",
code: { lang: "js", content: "let x = 5;\nconst y = 10;\nvar z = 15;" },
usageDescription: "Usos de variables en operaciones y funciones",
usageCode: { lang: "js", content: "let suma = x + y;\nconsole.log(suma);" }
},
{
id: 2,
name: "2. Tipos de datos",
description: "JavaScript tiene tipos primitivos como number, string, boolean, null, undefined, symbol",
code: { lang: "js", content: "let nombre = 'Nahuel';\nlet edad = 25;\nlet activo = true;" },
usageDescription: "Comprobar tipo de datos usando typeof",
usageCode: { lang: "js", content: "console.log(typeof nombre); // string\nconsole.log(typeof edad); // number" }
},
{
id: 3,
name: "3. Operadores aritméticos",
description: "Suma, resta, multiplicación, división y módulo",
code: { lang: "js", content: "let a = 10;\nlet b = 3;\nconsole.log(a + b);\nconsole.log(a - b);\nconsole.log(a * b);\nconsole.log(a / b);\nconsole.log(a % b);" },
usageDescription: "Operaciones matemáticas básicas",
usageCode: { lang: "js", content: "let resultado = (a + b) * 2;\nconsole.log(resultado);" }
},
{
id: 4,
name: "4. Concatenación de strings",
description: "Cómo unir strings usando + y template literals",
code: { lang: "js", content: "let nombre = 'Nahuel';\nlet saludo = 'Hola ' + nombre;\nlet saludo2 = `Hola ${nombre}`;" },
usageDescription: "Imprimir mensajes dinámicos",
usageCode: { lang: "js", content: "console.log(saludo);\nconsole.log(saludo2);" }
},
{
id: 5,
name: "5. Condicional if",
description: "Ejecutar código dependiendo de una condición",
code: { lang: "js", content: "let edad = 18;\nif (edad >= 18) {\n  console.log('Mayor de edad');\n} else {\n  console.log('Menor de edad');\n}" },
usageDescription: "Controlar flujo según condiciones",
usageCode: { lang: "js", content: "let clima = 'lluvioso';\nif(clima === 'soleado'){ console.log('Saca gafas'); }" }
},
{
id: 6,
name: "6. Operador ternario",
description: "Una forma abreviada de if-else",
code: { lang: "js", content: "let edad = 20;\nlet status = (edad >= 18) ? 'Adulto' : 'Menor';\nconsole.log(status);" },
usageDescription: "Asignar valores rápidamente según condición",
usageCode: { lang: "js", content: "let nota = 85;\nlet resultado = (nota >= 60) ? 'Aprobado' : 'Reprobado';\nconsole.log(resultado);" }
},
{
id: 7,
name: "7. Bucles for",
description: "Repetir código un número determinado de veces",
code: { lang: "js", content: "for(let i=0; i<5; i++){\n  console.log(i);\n}" },
usageDescription: "Iterar sobre arrays o rangos numéricos",
usageCode: { lang: "js", content: "let arr = [1,2,3];\nfor(let i=0; i<arr.length; i++){ console.log(arr[i]); }" }
},
{
id: 8,
name: "8. Bucles while",
description: "Ejecuta un bloque mientras la condición sea verdadera",
code: { lang: "js", content: "let i = 0;\nwhile(i < 5){\n  console.log(i);\n  i++;\n}" },
usageDescription: "Útil cuando no sabes cuántas veces repetir exactamente",
usageCode: { lang: "js", content: "let n = 0;\nwhile(n < 3){ console.log('Hola'); n++; }" }
},
{
id: 9,
name: "9. Bucles do-while",
description: "Se ejecuta al menos una vez y luego verifica la condición",
code: { lang: "js", content: "let i = 0;\ndo {\n  console.log(i);\n  i++;\n} while(i<5);" },
usageDescription: "Cuando quieres ejecutar algo al menos una vez",
usageCode: { lang: "js", content: "let x = 0;\ndo{ console.log('Repite'); x++; } while(x<2);" }
},
{
id: 10,
name: "10. Switch",
description: "Elegir entre múltiples opciones",
code: { lang: "js", content: "let color = 'rojo';\nswitch(color){\n case 'rojo': console.log('Detener'); break;\n case 'verde': console.log('Avanzar'); break;\n default: console.log('Precaución');\n}" },
usageDescription: "Útil para decisiones con varias opciones",
usageCode: { lang: "js", content: "let dia = 3;\nswitch(dia){ case 1: console.log('Lunes'); break; case 3: console.log('Miércoles'); break; }" }
},
{
id: 11,
name: "11. Arrays básicos",
description: "Cómo declarar y acceder a arrays",
code: { lang: "js", content: "let numeros = [1,2,3,4];\nconsole.log(numeros[0]);" },
usageDescription: "Almacenar múltiples valores en una sola variable",
usageCode: { lang: "js", content: "let frutas = ['manzana','banana'];\nconsole.log(frutas.length);" }
},
{
id: 12,
name: "12. Métodos de arrays (push, pop)",
description: "Agregar o quitar elementos al final",
code: { lang: "js", content: "let arr = [1,2];\narr.push(3);\narr.pop();" },
usageDescription: "Manipulación básica de arrays",
usageCode: { lang: "js", content: "let nums = [10]; nums.push(20); console.log(nums);" }
},
{
id: 13,
name: "13. Métodos de arrays (shift, unshift)",
description: "Agregar o quitar elementos al inicio",
code: { lang: "js", content: "let arr = [1,2];\narr.unshift(0);\narr.shift();" },
usageDescription: "Controlar inicio del array",
usageCode: { lang: "js", content: "let items = ['b']; items.unshift('a'); console.log(items);" }
},
{
id: 14,
name: "14. Funciones",
description: "Declarar funciones y llamarlas",
code: { lang: "js", content: "function saludar(nombre){\n  return `Hola ${nombre}`;\n}\nconsole.log(saludar('Nahuel'));" },
usageDescription: "Reutilizar código varias veces",
usageCode: { lang: "js", content: "function suma(a,b){ return a+b; } console.log(suma(2,3));" }
},
{
id: 15,
name: "15. Funciones anónimas y arrow functions",
description: "Formas cortas de declarar funciones",
code: { lang: "js", content: "const sumar = (a,b) => a+b;\nconsole.log(sumar(5,3));" },
usageDescription: "Útil para callbacks y funciones cortas",
usageCode: { lang: "js", content: "[1,2,3].map(n => n*2);" }
},
{
id: 16,
name: "16. Objetos básicos",
description: "Cómo crear y acceder a propiedades de objetos",
code: { lang: "js", content: "let persona = {nombre:'Nahuel', edad:25};\nconsole.log(persona.nombre);" },
usageDescription: "Almacenar datos estructurados",
usageCode: { lang: "js", content: "persona.edad = 26; console.log(persona.edad);" }
},
{
id: 17,
name: "17. Métodos de objetos",
description: "Funciones dentro de objetos",
code: { lang: "js", content: "let persona = {nombre:'Nahuel', saludar(){ return `Hola ${this.nombre}`; }};\nconsole.log(persona.saludar());" },
usageDescription: "Combinar datos y funciones",
usageCode: { lang: "js", content: "persona.edad = 30; console.log(persona.edad);" }
},
{
id: 18,
name: "18. Destructuring",
description: "Extraer valores de arrays y objetos",
code: { lang: "js", content: "let [a,b] = [1,2];\nlet {nombre,edad} = {nombre:'Nahuel',edad:25};" },
usageDescription: "Código más limpio y legible",
usageCode: { lang: "js", content: "console.log(nombre, edad, a, b);" }
},
{
id: 19,
name: "19. Operador spread",
description: "Expandir arrays u objetos",
code: { lang: "js", content: "let arr1 = [1,2];\nlet arr2 = [...arr1,3,4];\nlet obj1 = {a:1};\nlet obj2 = {...obj1, b:2};" },
usageDescription: "Clonar o combinar estructuras",
usageCode: { lang: "js", content: "console.log(arr2, obj2);" }
},
{
id: 20,
name: "20. Operador rest",
description: "Recoger parámetros restantes en funciones",
code: { lang: "js", content: "function suma(...numeros){ return numeros.reduce((a,b)=>a+b,0); }\nconsole.log(suma(1,2,3,4));" },
usageDescription: "Permitir número variable de argumentos",
usageCode: { lang: "js", content: "function crearLista(nombre,...items){ console.log(nombre, items); }" }
},
{
  id: 21,
  name: "21. Funciones recursivas",
  description: "Funciones que se llaman a sí mismas",
  code: { lang: "js", content: "function factorial(n){\n  if(n <= 1) return 1;\n  return n * factorial(n-1);\n}\nconsole.log(factorial(5));" },
  usageDescription: "Calcular factorial o estructuras recursivas",
  usageCode: { lang: "js", content: "function contarHasta(n){\n  if(n === 0) return;\n  console.log(n);\n  contarHasta(n-1);\n}\ncontarHasta(5);" }
},
{
  id: 22,
  name: "22. Template literals",
  description: "Strings con variables y expresiones dentro de backticks",
  code: { lang: "js", content: "let nombre = 'Nahuel';\nlet saludo = `Hola, ${nombre}!`;\nconsole.log(saludo);" },
  usageDescription: "Crear mensajes dinámicos fácilmente",
  usageCode: { lang: "js", content: "let a = 5, b = 3;\nconsole.log(`La suma de ${a} + ${b} es ${a+b}`);" }
},
{
  id: 23,
  name: "23. Objetos anidados",
  description: "Objetos dentro de objetos y acceso a sus propiedades",
  code: { lang: "js", content: "let persona = {nombre:'Nahuel', direccion:{ciudad:'Bs As', pais:'Argentina'}};\nconsole.log(persona.direccion.ciudad);" },
  usageDescription: "Organizar datos complejos",
  usageCode: { lang: "js", content: "console.log(persona['direccion']['pais']);" }
},
{
  id: 24,
  name: "24. Métodos de arrays (map)",
  description: "Transformar cada elemento de un array",
  code: { lang: "js", content: "let nums = [1,2,3];\nlet cuadrados = nums.map(n => n*n);\nconsole.log(cuadrados);" },
  usageDescription: "Aplicar operaciones a todos los elementos",
  usageCode: { lang: "js", content: "[10,20,30].map(x => x/2);" }
},
{
  id: 25,
  name: "25. Métodos de arrays (filter)",
  description: "Filtrar elementos según una condición",
  code: { lang: "js", content: "let nums = [1,2,3,4,5];\nlet pares = nums.filter(n => n%2===0);\nconsole.log(pares);" },
  usageDescription: "Obtener subconjuntos de datos",
  usageCode: { lang: "js", content: "[10,15,20,25].filter(n => n>15);" }
},
{
  id: 26,
  name: "26. Métodos de arrays (reduce)",
  description: "Reducir un array a un solo valor",
  code: { lang: "js", content: "let nums = [1,2,3,4];\nlet suma = nums.reduce((acc,n) => acc+n,0);\nconsole.log(suma);" },
  usageDescription: "Acumular valores de un array",
  usageCode: { lang: "js", content: "[10,20,30].reduce((a,b)=>a*b,1);" }
},
{
  id: 27,
  name: "27. Métodos de arrays (forEach)",
  description: "Recorrer elementos de un array sin devolver valor",
  code: { lang: "js", content: "let nums = [1,2,3];\nnums.forEach(n => console.log(n*2));" },
  usageDescription: "Realizar operaciones sin alterar el array",
  usageCode: { lang: "js", content: "['a','b','c'].forEach(l => console.log(l.toUpperCase()));" }
},
{
  id: 28,
  name: "28. Objetos dinámicos",
  description: "Agregar o modificar propiedades sobre la marcha",
  code: { lang: "js", content: "let obj = {};\nobj.nombre = 'Nahuel';\nobj.edad = 25;\nconsole.log(obj);" },
  usageDescription: "Construir objetos en tiempo de ejecución",
  usageCode: { lang: "js", content: "let persona = {};\npersona['pais'] = 'Argentina';" }
},
{
  id: 29,
  name: "29. Operadores lógicos",
  description: "AND (&&), OR (||), NOT (!)",
  code: { lang: "js", content: "let a = true, b = false;\nconsole.log(a && b);\nconsole.log(a || b);\nconsole.log(!a);" },
  usageDescription: "Combinación de condiciones",
  usageCode: { lang: "js", content: "let edad = 20;\nconsole.log(edad>=18 && edad<30);" }
},
{
  id: 30,
  name: "30. Comparaciones",
  description: "== vs === y otros operadores de comparación",
  code: { lang: "js", content: "console.log(5 == '5'); // true\nconsole.log(5 === '5'); // false" },
  usageDescription: "Comparar valores y tipos correctamente",
  usageCode: { lang: "js", content: "console.log(10 != '10'); // false\nconsole.log(10 !== '10'); // true" }
},
{
  id: 31,
  name: "31. Funciones con parámetros por defecto",
  description: "Asignar un valor si no se pasa argumento",
  code: { lang: "js", content: "function saludar(nombre='Usuario'){ console.log(`Hola ${nombre}`); }\nsaludar();\nsaludar('Nahuel');" },
  usageDescription: "Evita errores cuando faltan argumentos",
  usageCode: { lang: "js", content: "function sumar(a=0,b=0){ return a+b; }\nconsole.log(sumar(5));" }
},
{
  id: 32,
  name: "32. Funciones IIFE",
  description: "Funciones que se ejecutan inmediatamente después de ser definidas",
  code: { lang: "js", content: "(function(){ console.log('IIFE ejecutada'); })();" },
  usageDescription: "Encapsular código y evitar contaminación del scope global",
  usageCode: { lang: "js", content: "let resultado = (function(a,b){ return a+b; })(2,3);\nconsole.log(resultado);" }
},
{
  id: 33,
  name: "33. Template literals multilínea",
  description: "Crear strings en varias líneas fácilmente",
  code: { lang: "js", content: "let texto = `Esta es la primera línea\nY esta es la segunda línea`;\nconsole.log(texto);" },
  usageDescription: "Evita concatenaciones largas con +",
  usageCode: { lang: "js", content: "let mensaje = `Hola\nMundo`;\nconsole.log(mensaje);" }
},
{
  id: 34,
  name: "34. Arrays bidimensionales",
  description: "Arrays dentro de arrays",
  code: { lang: "js", content: "let matriz = [[1,2],[3,4]];\nconsole.log(matriz[0][1]);" },
  usageDescription: "Representar tablas o matrices",
  usageCode: { lang: "js", content: "matriz[1][0] = 10;\nconsole.log(matriz);" }
},
{
  id: 35,
  name: "35. Objetos con métodos dinámicos",
  description: "Crear métodos usando funciones flecha y normal",
  code: { lang: "js", content: "let persona = {nombre:'Nahuel', saludar(){ return `Hola ${this.nombre}`; }};\nconsole.log(persona.saludar());" },
  usageDescription: "Definir comportamiento dentro de objetos",
  usageCode: { lang: "js", content: "persona.edad = 26;\nconsole.log(persona.edad);" }
},
{
  id: 36,
  name: "36. Spread en arrays",
  description: "Combinar arrays fácilmente",
  code: { lang: "js", content: "let a = [1,2];\nlet b = [3,4];\nlet c = [...a,...b];\nconsole.log(c);" },
  usageDescription: "Clonar o combinar arrays sin mutarlos",
  usageCode: { lang: "js", content: "let nums = [0,...a,5];\nconsole.log(nums);" }
},
{
  id: 37,
  name: "37. Spread en objetos",
  description: "Clonar o combinar objetos",
  code: { lang: "js", content: "let obj1 = {a:1};\nlet obj2 = {b:2};\nlet obj3 = {...obj1,...obj2};\nconsole.log(obj3);" },
  usageDescription: "Evita modificar objetos originales",
  usageCode: { lang: "js", content: "let obj4 = {...obj3,c:3};\nconsole.log(obj4);" }
},
{
  id: 38,
  name: "38. Rest en arrays",
  description: "Recoger elementos restantes",
  code: { lang: "js", content: "let [primero,...resto] = [1,2,3,4];\nconsole.log(primero);\nconsole.log(resto);" },
  usageDescription: "Separar un elemento y guardar el resto",
  usageCode: { lang: "js", content: "let [a,b,...c] = [5,6,7,8];\nconsole.log(c);" }
},
{
  id: 39,
  name: "39. Rest en objetos",
  description: "Extraer propiedades y guardar las restantes",
  code: { lang: "js", content: "let {a,...resto} = {a:1,b:2,c:3};\nconsole.log(a);\nconsole.log(resto);" },
  usageDescription: "Manipular objetos conservando el resto de propiedades",
  usageCode: { lang: "js", content: "let {nombre,...otros} = {nombre:'Nahuel',edad:25,pais:'AR'};\nconsole.log(otros);" }
},
{
  id: 40,
  name: "40. Destructuring en funciones",
  description: "Recibir propiedades de objetos como parámetros",
  code: { lang: "js", content: "function saludar({nombre,edad}){\n  console.log(`Hola ${nombre}, tienes ${edad} años`);\n}\nsaludar({nombre:'Nahuel',edad:25});" },
  usageDescription: "Simplifica el acceso a propiedades",
  usageCode: { lang: "js", content: "function info({pais,ciudad}){ console.log(`${ciudad}, ${pais}`); }\ninfo({pais:'Argentina',ciudad:'Bs As'});" }
},
{
  id: 41,
  name: "41. Funciones flecha",
  description: "Sintaxis más corta para funciones",
  code: { lang: "js", content: "const sumar = (a,b) => a+b;\nconsole.log(sumar(2,3));" },
  usageDescription: "Funciones concisas y limpias",
  usageCode: { lang: "js", content: "const cuadrado = n => n*n;\nconsole.log(cuadrado(5));" }
},
{
  id: 42,
  name: "42. Objetos literales mejorados",
  description: "Propiedades y métodos usando nombres de variables",
  code: { lang: "js", content: "let nombre = 'Nahuel';\nlet persona = {nombre, saludar(){ return `Hola ${nombre}`; }};\nconsole.log(persona.saludar());" },
  usageDescription: "Evita repetir nombres en objetos",
  usageCode: { lang: "js", content: "let x=5,y=10; let punto={x,y}; console.log(punto);" }
},
{
  id: 43,
  name: "43. Métodos de arrays (find)",
  description: "Encontrar el primer elemento que cumpla una condición",
  code: { lang: "js", content: "let nums=[1,2,3,4];\nlet n = nums.find(x => x>2);\nconsole.log(n);" },
  usageDescription: "Búsquedas rápidas en arrays",
  usageCode: { lang: "js", content: "let personas=[{nombre:'A'},{nombre:'B'}];\nconsole.log(personas.find(p=>p.nombre==='B'));" }
},
{
  id: 44,
  name: "44. Métodos de arrays (some)",
  description: "Verifica si al menos un elemento cumple la condición",
  code: { lang: "js", content: "let nums=[1,2,3];\nconsole.log(nums.some(n=>n>2));" },
  usageDescription: "Comprobar existencia de valores",
  usageCode: { lang: "js", content: "let arr=[10,20];\nconsole.log(arr.some(x=>x>15));" }
},
{
  id: 45,
  name: "45. Métodos de arrays (every)",
  description: "Verifica si todos los elementos cumplen la condición",
  code: { lang: "js", content: "let nums=[2,4,6];\nconsole.log(nums.every(n=>n%2===0));" },
  usageDescription: "Comprobar uniformidad de datos",
  usageCode: { lang: "js", content: "[1,2,3].every(n=>n>0);" }
},
{
  id: 46,
  name: "46. Métodos de arrays (includes)",
  description: "Verifica si un array contiene un elemento",
  code: { lang: "js", content: "let nums=[1,2,3];\nconsole.log(nums.includes(2));" },
  usageDescription: "Comprobar existencia rápida sin buscar índice",
  usageCode: { lang: "js", content: "['a','b'].includes('c');" }
},
{
  id: 47,
  name: "47. Operador ternario",
  description: "Condición rápida en una sola línea",
  code: { lang: "js", content: "let edad = 20;\nlet mensaje = edad>=18 ? 'Mayor' : 'Menor';\nconsole.log(mensaje);" },
  usageDescription: "Sustituye if/else simples",
  usageCode: { lang: "js", content: "let resultado = 5>3 ? 'Sí' : 'No';" }
},
{
  id: 48,
  name: "48. Conversión de tipos",
  description: "String a número, número a string, booleanos",
  code: { lang: "js", content: "let num = '123';\nconsole.log(Number(num));\nconsole.log(String(123));\nconsole.log(Boolean(0));" },
  usageDescription: "Asegura tipos correctos en operaciones",
  usageCode: { lang: "js", content: "let b = !!'';\nconsole.log(b);" }
},
{
  id: 49,
  name: "49. Operador nullish (??)",
  description: "Asigna valor solo si es null o undefined",
  code: { lang: "js", content: "let nombre;\nlet n = nombre ?? 'Desconocido';\nconsole.log(n);" },
  usageDescription: "Evita usar valores nulos por defecto",
  usageCode: { lang: "js", content: "let x = null;\nconsole.log(x ?? 100);" }
},
{
  id: 50,
  name: "50. Encadenamiento opcional (?.)",
  description: "Evita errores si una propiedad no existe",
  code: { lang: "js", content: "let persona = {};\nconsole.log(persona.direccion?.ciudad);" },
  usageDescription: "Acceder propiedades profundas de forma segura",
  usageCode: { lang: "js", content: "let obj = {a:{b:2}};\nconsole.log(obj.a?.b);\nconsole.log(obj.x?.y);" }
},
{
  id: 51,
  name: "51. Clases en JS",
  description: "Definir objetos usando clases",
  code: { lang: "js", content: "class Persona {\n  constructor(nombre, edad) {\n    this.nombre = nombre;\n    this.edad = edad;\n  }\n  saludar() {\n    console.log(`Hola, soy ${this.nombre}`);\n  }\n}\nconst p = new Persona('Nahuel', 25);\np.saludar();" },
  usageDescription: "Crear múltiples instancias con propiedades y métodos",
  usageCode: { lang: "js", content: "let alumno = new Persona('Ana', 20);\nalumno.saludar();" }
},
{
  id: 52,
  name: "52. Herencia de clases",
  description: "Extender funcionalidades de otra clase",
  code: { lang: "js", content: "class Estudiante extends Persona {\n  constructor(nombre, edad, curso) {\n    super(nombre, edad);\n    this.curso = curso;\n  }\n}\nconst e = new Estudiante('Luis', 22, 'JS');\ne.saludar();" },
  usageDescription: "Reutilizar código y especializar objetos",
  usageCode: { lang: "js", content: "console.log(e.curso);" }
},
{
  id: 53,
  name: "53. Sets",
  description: "Colecciones de valores únicos",
  code: { lang: "js", content: "let s = new Set([1,2,2,3]);\nconsole.log(s);" },
  usageDescription: "Evitar duplicados en arrays",
  usageCode: { lang: "js", content: "s.add(4);\ns.delete(2);\nconsole.log(s.has(3));" }
},
{
  id: 54,
  name: "54. Maps",
  description: "Colecciones de pares clave-valor",
  code: { lang: "js", content: "let m = new Map();\nm.set('a',1);\nm.set('b',2);\nconsole.log(m.get('a'));" },
  usageDescription: "Almacenar datos con clave personalizada",
  usageCode: { lang: "js", content: "m.delete('b');\nconsole.log(m);" }
},
{
  id: 55,
  name: "55. WeakMap",
  description: "Map que no evita garbage collection de objetos",
  code: { lang: "js", content: "let wm = new WeakMap();\nlet obj = {};\nwm.set(obj, 'valor');\nconsole.log(wm.has(obj));" },
  usageDescription: "Asociar datos a objetos sin prevenir su eliminación",
  usageCode: { lang: "js", content: "obj = null;\n// El valor asociado se limpia automáticamente" }
},
{
  id: 56,
  name: "56. WeakSet",
  description: "Set que guarda referencias débiles a objetos",
  code: { lang: "js", content: "let ws = new WeakSet();\nlet o = {};\nws.add(o);\nconsole.log(ws.has(o));" },
  usageDescription: "Almacenar objetos temporales sin bloquear GC",
  usageCode: { lang: "js", content: "o = null;\n// El objeto se elimina automáticamente" }
},
{
  id: 57,
  name: "57. Promesas",
  description: "Manejar operaciones asíncronas",
  code: { lang: "js", content: "let p = new Promise((resolve,reject)=>{\n  setTimeout(()=>resolve('Hecho'),1000);\n});\np.then(console.log);" },
  usageDescription: "Evitar callbacks anidados y manejar async",
  usageCode: { lang: "js", content: "p.catch(err=>console.log(err));" }
},
{
  id: 58,
  name: "58. Async/Await",
  description: "Sintaxis más limpia para promesas",
  code: { lang: "js", content: "async function demo(){\n  let resultado = await p;\n  console.log(resultado);\n}\ndemo();" },
  usageDescription: "Escribir código asíncrono como si fuera síncrono",
  usageCode: { lang: "js", content: "async function obtener(){\n  try{\n    let r = await fetch('https://jsonplaceholder.typicode.com/todos/1');\n    let data = await r.json();\n    console.log(data);\n  }catch(e){ console.log(e); }\n}\nobtener();" }
},
{
  id: 59,
  name: "59. Fetch API",
  description: "Hacer solicitudes HTTP",
  code: { lang: "js", content: "fetch('https://jsonplaceholder.typicode.com/todos/1')\n  .then(res=>res.json())\n  .then(data=>console.log(data));" },
  usageDescription: "Obtener datos de servidores o APIs",
  usageCode: { lang: "js", content: "async function getData(){\n  let res = await fetch('https://jsonplaceholder.typicode.com/posts');\n  let d = await res.json();\n  console.log(d);\n}\ngetData();" }
},
{
  id: 60,
  name: "60. JSON.stringify y JSON.parse",
  description: "Convertir objetos a strings y viceversa",
  code: { lang: "js", content: "let obj = {a:1,b:2};\nlet str = JSON.stringify(obj);\nconsole.log(str);\nlet o2 = JSON.parse(str);\nconsole.log(o2);" },
  usageDescription: "Guardar o enviar objetos a través de la red",
  usageCode: { lang: "js", content: "localStorage.setItem('datos', JSON.stringify(obj));\nlet read = JSON.parse(localStorage.getItem('datos'));" }
},
{
  id: 61,
  name: "61. Operador typeof",
  description: "Obtener el tipo de una variable",
  code: { lang: "js", content: "console.log(typeof 5);\nconsole.log(typeof 'Hola');\nconsole.log(typeof {});" },
  usageDescription: "Verificar tipos antes de operar",
  usageCode: { lang: "js", content: "let x;\nconsole.log(typeof x);" }
},
{
  id: 62,
  name: "62. Operador instanceof",
  description: "Verificar si un objeto pertenece a una clase",
  code: { lang: "js", content: "let p = new Persona('A',20);\nconsole.log(p instanceof Persona);" },
  usageDescription: "Validar instancias antes de usar métodos",
  usageCode: { lang: "js", content: "console.log([] instanceof Array);" }
},
{
  id: 63,
  name: "63. Operador in",
  description: "Comprobar si una propiedad existe en un objeto",
  code: { lang: "js", content: "let obj={a:1};\nconsole.log('a' in obj);\nconsole.log('b' in obj);" },
  usageDescription: "Evitar errores al acceder propiedades inexistentes",
  usageCode: { lang: "js", content: "console.log('length' in []);" }
},
{
  id: 64,
  name: "64. for...of",
  description: "Recorrer arrays o iterables",
  code: { lang: "js", content: "let arr=[1,2,3];\nfor(let n of arr){ console.log(n); }" },
  usageDescription: "Iteración simple sobre valores",
  usageCode: { lang: "js", content: "for(let char of 'Hola'){ console.log(char); }" }
},
{
  id: 65,
  name: "65. for...in",
  description: "Recorrer propiedades de un objeto",
  code: { lang: "js", content: "let obj={a:1,b:2};\nfor(let key in obj){ console.log(key, obj[key]); }" },
  usageDescription: "Iteración sobre claves de objetos",
  usageCode: { lang: "js", content: "for(let k in [10,20]){ console.log(k); }" }
},
{
  id: 66,
  name: "66. Operador de propagación en funciones",
  description: "Pasar array como argumentos",
  code: { lang: "js", content: "function sumar(a,b,c){ return a+b+c; }\nlet nums=[1,2,3];\nconsole.log(sumar(...nums));" },
  usageDescription: "Evita desestructurar manualmente arrays",
  usageCode: { lang: "js", content: "Math.max(...[5,10,3]);" }
},
{
  id: 67,
  name: "67. Symbol",
  description: "Crear identificadores únicos",
  code: { lang: "js", content: "let sym = Symbol('id');\nlet obj = {};\nobj[sym]='valor';\nconsole.log(obj[sym]);" },
  usageDescription: "Evitar colisiones de propiedades",
  usageCode: { lang: "js", content: "let s1=Symbol(); let s2=Symbol(); console.log(s1===s2);" }
},
{
  id: 68,
  name: "68. Generadores",
  description: "Funciones que pueden pausar su ejecución",
  code: { lang: "js", content: "function* gen(){\n  yield 1;\n  yield 2;\n}\nlet g = gen();\nconsole.log(g.next().value);\nconsole.log(g.next().value);" },
  usageDescription: "Iterar paso a paso y controlar flujo",
  usageCode: { lang: "js", content: "for(let v of gen()){ console.log(v); }" }
},
{
  id: 69,
  name: "69. Iterables personalizados",
  description: "Crear objetos que se puedan recorrer con for...of",
  code: { lang: "js", content: "let iterable = {\n  *[Symbol.iterator](){ yield 1; yield 2; }\n};\nfor(let v of iterable){ console.log(v); }" },
  usageDescription: "Definir objetos recorribles",
  usageCode: { lang: "js", content: "console.log([...iterable]);" }
},
{
  id: 70,
  name: "70. SetTimeout y SetInterval",
  description: "Ejecutar código después de un tiempo o repetidamente",
  code: { lang: "js", content: "setTimeout(()=>console.log('1s después'),1000);\nlet id = setInterval(()=>console.log('Cada 2s'),2000);\nsetTimeout(()=>clearInterval(id),7000);" },
  usageDescription: "Temporizadores y tareas repetitivas",
  usageCode: { lang: "js", content: "function esperar(ms){ return new Promise(r=>setTimeout(r,ms)); }" }
},
{
  id: 71,
  name: "71. Manejo de errores con try/catch",
  description: "Capturar y manejar errores",
  code: { lang: "js", content: "try {\n  throw new Error('Ocurrió un error');\n} catch(e) {\n  console.log(e.message);\n}" },
  usageDescription: "Evitar que errores detengan la ejecución",
  usageCode: { lang: "js", content: "try { JSON.parse('mal') } catch(e) { console.log('JSON inválido'); }" }
},
{
  id: 72,
  name: "72. finally",
  description: "Código que se ejecuta siempre, haya error o no",
  code: { lang: "js", content: "try {\n  console.log('Intento');\n} catch(e) {\n  console.log('Error');\n} finally {\n  console.log('Siempre');\n}" },
  usageDescription: "Liberar recursos o ejecutar limpieza",
  usageCode: { lang: "js", content: "finally { console.log('Cerrando conexión'); }" }
},
{
  id: 73,
  name: "73. throw",
  description: "Lanzar errores manualmente",
  code: { lang: "js", content: "function dividir(a,b){\n  if(b===0) throw new Error('División por cero');\n  return a/b;\n}\nconsole.log(dividir(10,2));" },
  usageDescription: "Controlar condiciones no válidas",
  usageCode: { lang: "js", content: "try{ dividir(5,0) } catch(e){ console.log(e.message); }" }
},
{
  id: 74,
  name: "74. Operadores lógicos (&&, ||)",
  description: "Combinar condiciones",
  code: { lang: "js", content: "let a = true; let b = false;\nconsole.log(a && b);\nconsole.log(a || b);" },
  usageDescription: "Tomar decisiones múltiples",
  usageCode: { lang: "js", content: "let x = 0; let y = x || 10;\nconsole.log(y);" }
},
{
  id: 75,
  name: "75. Operador AND lógico corto-circuito",
  description: "Ejecutar código solo si condición es verdadera",
  code: { lang: "js", content: "let user = {name:'Nahuel'};\nuser && console.log(user.name);" },
  usageDescription: "Evitar errores con objetos nulos",
  usageCode: { lang: "js", content: "null && console.log('No se ejecuta');" }
},
{
  id: 76,
  name: "76. Operador OR lógico corto-circuito",
  description: "Asignar valor por defecto si es falsy",
  code: { lang: "js", content: "let nombre;\nlet n = nombre || 'Anonimo';\nconsole.log(n);" },
  usageDescription: "Valores por defecto rápido",
  usageCode: { lang: "js", content: "console.log('' || 'default');" }
},
{
  id: 77,
  name: "77. Función bind",
  description: "Fijar valor de this en funciones",
  code: { lang: "js", content: "let obj = {x:10};\nfunction mostrar(){ console.log(this.x); }\nlet f = mostrar.bind(obj);\nf();" },
  usageDescription: "Evitar problemas de this en callbacks",
  usageCode: { lang: "js", content: "setTimeout(mostrar.bind(obj),1000);" }
},
{
  id: 78,
  name: "78. Función call",
  description: "Invocar función con this específico",
  code: { lang: "js", content: "let obj = {x:5};\nfunction demo(y){ console.log(this.x + y); }\ndemo.call(obj,10);" },
  usageDescription: "Llamar función con contexto deseado",
  usageCode: { lang: "js", content: "function saludar(){ console.log(`Hola ${this.name}`); }\nsaludar.call({name:'Ana'});" }
},
{
  id: 79,
  name: "79. Función apply",
  description: "Llamar función con this y argumentos como array",
  code: { lang: "js", content: "function suma(a,b){ return a+b; }\nconsole.log(suma.apply(null,[2,3]));" },
  usageDescription: "Útil para pasar arrays como argumentos",
  usageCode: { lang: "js", content: "let max = Math.max.apply(null,[5,10,2]);\nconsole.log(max);" }
},
{
  id: 80,
  name: "80. Destructuring en arrays",
  description: "Asignar variables desde array",
  code: { lang: "js", content: "let arr=[1,2,3];\nlet [a,b,c]=arr;\nconsole.log(a,b,c);" },
  usageDescription: "Evita acceder manualmente a cada índice",
  usageCode: { lang: "js", content: "let [x,,y]=arr;\nconsole.log(x,y);" }
},
{
  id: 81,
  name: "81. Destructuring con valores por defecto",
  description: "Asignar valor si elemento es undefined",
  code: { lang: "js", content: "let arr=[1];\nlet [a=0,b=2]=arr;\nconsole.log(a,b);" },
  usageDescription: "Evita undefined inesperados",
  usageCode: { lang: "js", content: "let [x=5,y=10]=[];\nconsole.log(x,y);" }
},
{
  id: 82,
  name: "82. Destructuring con renombrado",
  description: "Cambiar nombre de variable al desestructurar",
  code: { lang: "js", content: "let obj={nombre:'Nahuel'};\nlet {nombre:n}=obj;\nconsole.log(n);" },
  usageDescription: "Evita conflictos de nombres",
  usageCode: { lang: "js", content: "let {nombre:fullName} = {nombre:'Ana'};\nconsole.log(fullName);" }
},
{
  id: 83,
  name: "83. Default parameters con destructuring",
  description: "Valores por defecto en objetos desestructurados",
  code: { lang: "js", content: "function demo({a=1,b=2}={}){ console.log(a,b); }\ndemo({a:10});\ndemo();" },
  usageDescription: "Evita errores si no se pasa objeto",
  usageCode: { lang: "js", content: "demo({b:5});" }
},
{
  id: 84,
  name: "84. Métodos estáticos en clases",
  description: "Métodos que no necesitan instancia",
  code: { lang: "js", content: "class Mat{\n  static sumar(a,b){ return a+b; }\n}\nconsole.log(Mat.sumar(2,3));" },
  usageDescription: "Funciones auxiliares relacionadas con la clase",
  usageCode: { lang: "js", content: "console.log(Mat.sumar(10,5));" }
},
{
  id: 85,
  name: "85. Propiedades privadas en clases (#)",
  description: "Atributos que no se pueden acceder fuera",
  code: { lang: "js", content: "class Persona{\n  #edad;\n  constructor(edad){ this.#edad=edad; }\n  mostrar(){ console.log(this.#edad); }\n}\nlet p=new Persona(25);\np.mostrar();" },
  usageDescription: "Ocultar datos internos de la clase",
  usageCode: { lang: "js", content: "// p.#edad // Error" }
},
{
  id: 86,
  name: "86. Métodos getter y setter",
  description: "Acceder y modificar propiedades de forma controlada",
  code: { lang: "js", content: "class Persona{\n  constructor(nombre){ this._nombre=nombre; }\n  get nombre(){ return this._nombre; }\n  set nombre(n){ this._nombre=n; }\n}\nlet p=new Persona('Nahuel');\nconsole.log(p.nombre);\np.nombre='Ana';\nconsole.log(p.nombre);" },
  usageDescription: "Validar o transformar datos al acceder o modificar",
  usageCode: { lang: "js", content: "p.nombre='Luis'; console.log(p.nombre);" }
},
{
  id: 87,
  name: "87. Métodos de arrays (map)",
  description: "Transformar cada elemento de un array",
  code: { lang: "js", content: "let nums=[1,2,3];\nlet dobles = nums.map(n => n*2);\nconsole.log(dobles);" },
  usageDescription: "Crear un nuevo array modificado",
  usageCode: { lang: "js", content: "let nombres=['Ana','Luis'];\nconsole.log(nombres.map(n=>n.toUpperCase()));" }
},
{
  id: 88,
  name: "88. Métodos de arrays (filter)",
  description: "Filtrar elementos según condición",
  code: { lang: "js", content: "let nums=[1,2,3,4];\nlet pares = nums.filter(n=>n%2===0);\nconsole.log(pares);" },
  usageDescription: "Crear subarrays según criterios",
  usageCode: { lang: "js", content: "let arr=['a','b','c']; console.log(arr.filter(x=>x!=='b'));" }
},
{
  id: 89,
  name: "89. Métodos de arrays (reduce)",
  description: "Reducir array a un solo valor",
  code: { lang: "js", content: "let nums=[1,2,3];\nlet suma = nums.reduce((a,b)=>a+b,0);\nconsole.log(suma);" },
  usageDescription: "Acumular resultados de arrays",
  usageCode: { lang: "js", content: "let mult = [2,3,4].reduce((a,b)=>a*b,1);\nconsole.log(mult);" }
},
{
  id: 90,
  name: "90. Métodos de arrays (findIndex)",
  description: "Encontrar índice del primer elemento que cumple condición",
  code: { lang: "js", content: "let nums=[1,2,3];\nconsole.log(nums.findIndex(n=>n>1));" },
  usageDescription: "Saber posición en el array",
  usageCode: { lang: "js", content: "[10,20,30].findIndex(x=>x===20);" }
},
{
  id: 91,
  name: "91. Métodos de arrays (flat)",
  description: "Aplanar arrays anidados",
  code: { lang: "js", content: "let arr=[[1,2],[3,4]];\nconsole.log(arr.flat());" },
  usageDescription: "Simplificar estructuras anidadas",
  usageCode: { lang: "js", content: "[[1,[2]],3].flat(2);" }
},
{
  id: 92,
  name: "92. Métodos de arrays (flatMap)",
  description: "Map + flat en una sola operación",
  code: { lang: "js", content: "let arr=[1,2,3];\nconsole.log(arr.flatMap(n=>[n,n*2]));" },
  usageDescription: "Combinar transformación y aplanamiento",
  usageCode: { lang: "js", content: "[1,2].flatMap(n=>[n,n+1]);" }
},
{
  id: 93,
  name: "93. Template literals",
  description: "Strings con variables fácilmente",
  code: { lang: "js", content: "let nombre='Nahuel';\nconsole.log(`Hola ${nombre}`);" },
  usageDescription: "Evitar concatenaciones largas",
  usageCode: { lang: "js", content: "let a=5; let b=3; console.log(`Suma: ${a+b}`);" }
},
{
  id: 94,
  name: "94. Tagged templates",
  description: "Procesar template literals con función",
  code: { lang: "js", content: "function tag(parts,...vals){ console.log(parts, vals); return 'ok'; }\nlet result = tag`Hola ${'Mundo'}!`;\nconsole.log(result);" },
  usageDescription: "Manipular strings dinámicamente",
  usageCode: { lang: "js", content: "tag`Valor: ${42}`;" }
},
{
  id: 95,
  name: "95. String methods (includes)",
  description: "Verificar si string contiene otro",
  code: { lang: "js", content: "let str='Hola Mundo';\nconsole.log(str.includes('Mundo'));" },
  usageDescription: "Búsquedas simples en textos",
  usageCode: { lang: "js", content: "'Hola'.includes('a');" }
},
{
  id: 96,
  name: "96. String methods (startsWith / endsWith)",
  description: "Comprobar inicio o fin de un string",
  code: { lang: "js", content: "let str='Hola Mundo';\nconsole.log(str.startsWith('Ho'));\nconsole.log(str.endsWith('do'));" },
  usageDescription: "Validaciones rápidas de strings",
  usageCode: { lang: "js", content: "'test.js'.endsWith('.js');" }
},
{
  id: 97,
  name: "97. String methods (split / join)",
  description: "Dividir y unir strings",
  code: { lang: "js", content: "let str='a,b,c';\nconsole.log(str.split(','));\nconsole.log(['x','y'].join('-'));" },
  usageDescription: "Manipular cadenas y listas",
  usageCode: { lang: "js", content: "'hola mundo'.split(' ');" }
},
{
  id: 98,
  name: "98. String methods (trim, trimStart, trimEnd)",
  description: "Eliminar espacios innecesarios",
  code: { lang: "js", content: "let s='  hola  ';\nconsole.log(s.trim());\nconsole.log(s.trimStart());\nconsole.log(s.trimEnd());" },
  usageDescription: "Limpiar datos de entrada",
  usageCode: { lang: "js", content: "'  test  '.trim();" }
},
{
  id: 99,
  name: "99. Number methods (toFixed, toPrecision)",
  description: "Formatear números",
  code: { lang: "js", content: "let n=3.14159;\nconsole.log(n.toFixed(2));\nconsole.log(n.toPrecision(3));" },
  usageDescription: "Mostrar números con control de decimales",
  usageCode: { lang: "js", content: "let x=2.71828; console.log(x.toFixed(3));" }
},
{
  id: 100,
  name: "100. Math object",
  description: "Funciones matemáticas",
  code: { lang: "js", content: "console.log(Math.max(1,5,3));\nconsole.log(Math.min(1,5,3));\nconsole.log(Math.round(4.6));\nconsole.log(Math.random());" },
  usageDescription: "Operaciones matemáticas avanzadas",
  usageCode: { lang: "js", content: "console.log(Math.floor(4.9)); console.log(Math.ceil(4.1));" }
},
{
  id: 101,
  name: "101. Operador nullish (??)",
  description: "Asignar valor por defecto solo si es null o undefined",
  code: { lang: "js", content: "let x = null;\nlet y = x ?? 10;\nconsole.log(y);" },
  usageDescription: "Evitar sobrescribir valores falsy como 0 o ''",
  usageCode: { lang: "js", content: "let a = 0;\nconsole.log(a ?? 5);" }
},
{
  id: 102,
  name: "102. Optional chaining (?.)",
  description: "Acceder a propiedades sin lanzar error si no existen",
  code: { lang: "js", content: "let obj = {user:{name:'Nahuel'}};\nconsole.log(obj.user?.name);\nconsole.log(obj.profile?.age);" },
  usageDescription: "Evitar errores al acceder a propiedades anidadas",
  usageCode: { lang: "js", content: "console.log(obj?.profile?.age);" }
},
{
  id: 103,
  name: "103. Nullish coalescing con objetos",
  description: "Combinar optional chaining y ??",
  code: { lang: "js", content: "let user = {};\nlet name = user.name ?? 'Anonimo';\nconsole.log(name);" },
  usageDescription: "Valores por defecto seguros para objetos incompletos",
  usageCode: { lang: "js", content: "console.log(user?.name ?? 'Desconocido');" }
},
{
  id: 104,
  name: "104. Operador de encadenamiento lógico (&&=, ||=, ??=)",
  description: "Asignaciones condicionales compactas",
  code: { lang: "js", content: "let a = 0;\na ||= 5;\nconsole.log(a);\nlet b;\nb ??= 10;\nconsole.log(b);" },
  usageDescription: "Simplificar asignaciones condicionales",
  usageCode: { lang: "js", content: "let c = true; c &&= false; console.log(c);" }
},
{
  id: 105,
  name: "105. Rest properties en objetos",
  description: "Extraer propiedades y agrupar el resto",
  code: { lang: "js", content: "let obj = {a:1,b:2,c:3};\nlet {a, ...rest} = obj;\nconsole.log(a, rest);" },
  usageDescription: "Separar datos importantes del resto",
  usageCode: { lang: "js", content: "let {b,...others}=obj; console.log(b, others);" }
},
{
  id: 106,
  name: "106. Spread en objetos",
  description: "Clonar o combinar objetos",
  code: { lang: "js", content: "let o1={a:1}; let o2={b:2};\nlet combined = {...o1, ...o2};\nconsole.log(combined);" },
  usageDescription: "Copiar o mezclar objetos fácilmente",
  usageCode: { lang: "js", content: "let clone = {...o1}; console.log(clone);" }
},
{
  id: 107,
  name: "107. Dynamic property names",
  description: "Crear propiedades usando variables",
  code: { lang: "js", content: "let prop='edad';\nlet obj={ [prop]:25 };\nconsole.log(obj);" },
  usageDescription: "Definir propiedades dinámicamente",
  usageCode: { lang: "js", content: "let key='name'; let user={ [key]:'Ana' }; console.log(user);" }
},
{
  id: 108,
  name: "108. Computed method names",
  description: "Métodos de objeto con nombre dinámico",
  code: { lang: "js", content: "let methodName='saludar';\nlet obj={ [methodName](){ console.log('Hola'); } };\nobj.saludar();" },
  usageDescription: "Crear métodos flexibles según variables",
  usageCode: { lang: "js", content: "let action='run'; let obj2={ [action](){ console.log('Run'); } }; obj2.run();" }
},
{
  id: 109,
  name: "109. BigInt",
  description: "Números enteros muy grandes",
  code: { lang: "js", content: "let big = 123456789012345678901234567890n;\nconsole.log(big);" },
  usageDescription: "Trabajar con enteros que superan Number.MAX_SAFE_INTEGER",
  usageCode: { lang: "js", content: "let x = BigInt(9007199254740991); console.log(x+1n);" }
},
{
  id: 110,
  name: "110. Nullish y BigInt combinados",
  description: "Valores por defecto con BigInt",
  code: { lang: "js", content: "let n;\nlet val = n ?? 100n;\nconsole.log(val);" },
  usageDescription: "Inicializar BigInt solo si undefined o null",
  usageCode: { lang: "js", content: "let b; b ??= 50n; console.log(b);" }
},
{
  id: 111,
  name: "111. Optional chaining en arrays",
  description: "Acceder a elementos sin error si no existen",
  code: { lang: "js", content: "let arr=[{name:'Ana'}];\nconsole.log(arr[0]?.name);\nconsole.log(arr[1]?.name);" },
  usageDescription: "Evitar errores en arrays incompletos",
  usageCode: { lang: "js", content: "let users=[]; console.log(users[0]?.id);" }
},
{
  id: 112,
  name: "112. Dynamic import",
  description: "Importar módulos bajo demanda",
  code: { lang: "js", content: "async function cargar(){\n  const mod = await import('./mod.js');\n  mod.hola();\n}\ncargar();" },
  usageDescription: "Reducir tamaño inicial de bundle",
  usageCode: { lang: "js", content: "import('./utils.js').then(u=>u.doSomething());" }
},
{
  id: 113,
  name: "113. Modules export/import",
  description: "Exportar e importar funciones o variables",
  code: { lang: "js", content: "export function saludar(){ console.log('Hola'); }\nimport {saludar} from './mod.js';\nsaludar();" },
  usageDescription: "Organizar código en módulos",
  usageCode: { lang: "js", content: "export const PI=3.14;\nimport {PI} from './math.js'; console.log(PI);" }
},
{
  id: 114,
  name: "114. Default exports",
  description: "Exportar un único valor por defecto",
  code: { lang: "js", content: "export default function(){ console.log('Hola'); }\nimport fn from './mod.js';\nfn();" },
  usageDescription: "Simplificar importaciones principales",
  usageCode: { lang: "js", content: "import miFuncion from './func.js'; miFuncion();" }
},
{
  id: 115,
  name: "115. Named exports",
  description: "Exportar múltiples valores con nombre",
  code: { lang: "js", content: "export const a=1; export function f(){return 2;}\nimport {a,f} from './mod.js'; console.log(a,f());" },
  usageDescription: "Exportar varias funciones o constantes",
  usageCode: { lang: "js", content: "import {a} from './mod.js'; console.log(a);" }
},
{
  id: 116,
  name: "116. for await...of",
  description: "Iterar sobre promesas asíncronas",
  code: { lang: "js", content: "async function* gen(){ yield 1; yield 2; }\n(async()=>{\n  for await(let v of gen()) console.log(v);\n})();" },
  usageDescription: "Procesar datos asíncronos en bucles",
  usageCode: { lang: "js", content: "async function* ag(){ yield await Promise.resolve(10); }\nfor await(let v of ag()) console.log(v);" }
},
{
  id: 117,
  name: "117. Promise.all",
  description: "Esperar múltiples promesas simultáneamente",
  code: { lang: "js", content: "let p1=Promise.resolve(1);\nlet p2=Promise.resolve(2);\nPromise.all([p1,p2]).then(console.log);" },
  usageDescription: "Sincronizar tareas asíncronas",
  usageCode: { lang: "js", content: "Promise.all([fetch(url1),fetch(url2)]).then(res=>console.log(res));" }
},
{
  id: 118,
  name: "118. Promise.race",
  description: "Responder cuando la primera promesa se cumple",
  code: { lang: "js", content: "let p1=new Promise(r=>setTimeout(()=>r('p1'),1000));\nlet p2=new Promise(r=>setTimeout(()=>r('p2'),500));\nPromise.race([p1,p2]).then(console.log);" },
  usageDescription: "Obtener el resultado más rápido",
  usageCode: { lang: "js", content: "Promise.race([fetch(url1),fetch(url2)]).then(console.log);" }
},
{
  id: 119,
  name: "119. Promise.allSettled",
  description: "Esperar a que todas promesas terminen, sin importar éxito/error",
  code: { lang: "js", content: "let p1=Promise.resolve('ok');\nlet p2=Promise.reject('fail');\nPromise.allSettled([p1,p2]).then(console.log);" },
  usageDescription: "Ver resultados completos de múltiples promesas",
  usageCode: { lang: "js", content: "Promise.allSettled([fetch(url1),fetch(url2)]).then(console.log);" }
},
{
  id: 120,
  name: "120. Promise.any",
  description: "Devuelve la primera promesa que se cumpla correctamente",
  code: { lang: "js", content: "let p1=Promise.reject('fail');\nlet p2=Promise.resolve('ok');\nPromise.any([p1,p2]).then(console.log);" },
  usageDescription: "Ignorar promesas fallidas y tomar la primera exitosa",
  usageCode: { lang: "js", content: "Promise.any([fetch(url1).catch(()=>{}), fetch(url2)]).then(console.log);" }
},
{
  id: 121,
  name: "121. Async / Await",
  description: "Sintaxis moderna para manejar promesas",
  code: { lang: "js", content: "async function demo(){\n  let res = await Promise.resolve(10);\n  console.log(res);\n}\ndemo();" },
  usageDescription: "Evitar .then y manejar promesas de forma lineal",
  usageCode: { lang: "js", content: "async function fetchData(){\n  let data = await fetch(url).then(r=>r.json());\n  console.log(data);\n}" }
},
{
  id: 122,
  name: "122. IIFE (Immediately Invoked Function Expression)",
  description: "Función que se ejecuta inmediatamente",
  code: { lang: "js", content: "(function(){ console.log('Hola IIFE'); })();" },
  usageDescription: "Evitar contaminar el scope global",
  usageCode: { lang: "js", content: "(()=>{ console.log('Arrow IIFE'); })();" }
},
{
  id: 123,
  name: "123. Module pattern",
  description: "Encapsular código en módulos",
  code: { lang: "js", content: "const miModulo = (() => {\n  let privado = 0;\n  return { mostrar: ()=>console.log(privado) };\n})();\nmiModulo.mostrar();" },
  usageDescription: "Proteger variables internas y exponer solo lo necesario",
  usageCode: { lang: "js", content: "console.log(miModulo.privado); // undefined" }
},
{
  id: 124,
  name: "124. Clases y herencia",
  description: "Extender clases para reutilizar código",
  code: { lang: "js", content: "class Persona{ constructor(n){ this.nombre=n; } }\nclass Estudiante extends Persona{ constructor(n, m){ super(n); this.materia=m; } }\nlet e=new Estudiante('Ana','Math'); console.log(e);" },
  usageDescription: "Crear jerarquías de objetos fácilmente",
  usageCode: { lang: "js", content: "console.log(e.nombre, e.materia);" }
},
{
  id: 125,
  name: "125. Super en métodos",
  description: "Llamar métodos de la clase padre",
  code: { lang: "js", content: "class A{ saludo(){ console.log('Hola A'); } }\nclass B extends A{ saludo(){ super.saludo(); console.log('Hola B'); } }\nnew B().saludo();" },
  usageDescription: "Extender comportamiento de métodos sin reescribir todo",
  usageCode: { lang: "js", content: "// Salida: Hola A\n//         Hola B" }
},
{
  id: 126,
  name: "126. Set",
  description: "Colección de valores únicos",
  code: { lang: "js", content: "let s = new Set([1,2,2,3]);\nconsole.log(s);" },
  usageDescription: "Evitar duplicados en listas",
  usageCode: { lang: "js", content: "s.add(4); console.log(s.has(2)); s.delete(1);" }
},
{
  id: 127,
  name: "127. WeakSet",
  description: "Set que no previene garbage collection",
  code: { lang: "js", content: "let ws = new WeakSet();\nlet obj={};\nws.add(obj);\nconsole.log(ws.has(obj));" },
  usageDescription: "Guardar referencias débiles a objetos",
  usageCode: { lang: "js", content: "obj=null; // objeto se limpia automáticamente" }
},
{
  id: 128,
  name: "128. Map",
  description: "Colección clave-valor",
  code: { lang: "js", content: "let m = new Map();\nm.set('a',1);\nm.set('b',2);\nconsole.log(m.get('a'));" },
  usageDescription: "Almacenar datos con claves de cualquier tipo",
  usageCode: { lang: "js", content: "for(let [k,v] of m) console.log(k,v);" }
},
{
  id: 129,
  name: "129. WeakMap",
  description: "Map con claves débiles",
  code: { lang: "js", content: "let wm = new WeakMap();\nlet key={};\nwm.set(key,'valor');\nconsole.log(wm.get(key));" },
  usageDescription: "Evitar memory leaks con claves temporales",
  usageCode: { lang: "js", content: "key=null; // objeto se limpia automáticamente" }
},
{
  id: 130,
  name: "130. Symbol",
  description: "Identificador único",
  code: { lang: "js", content: "let sym = Symbol('id');\nlet obj = {[sym]:'valor'};\nconsole.log(obj[sym]);" },
  usageDescription: "Evitar conflictos de nombres en objetos",
  usageCode: { lang: "js", content: "const s2=Symbol('id'); console.log(s2!==sym);" }
},
{
  id: 131,
  name: "131. Iterators",
  description: "Objetos que definen cómo iterar",
  code: { lang: "js", content: "let it = [1,2,3][Symbol.iterator]();\nconsole.log(it.next());\nconsole.log(it.next());" },
  usageDescription: "Controlar iteración de estructuras personalizadas",
  usageCode: { lang: "js", content: "for(let v of [1,2,3]) console.log(v);" }
},
{
  id: 132,
  name: "132. Generators",
  description: "Funciones que pueden pausar ejecución",
  code: { lang: "js", content: "function* gen(){ yield 1; yield 2; }\nlet g=gen(); console.log(g.next());" },
  usageDescription: "Crear secuencias bajo demanda",
  usageCode: { lang: "js", content: "for(let val of gen()) console.log(val);" }
},
{
  id: 133,
  name: "133. Generators con parámetros",
  description: "Enviar valores a generador",
  code: { lang: "js", content: "function* gen(){ let x = yield 1; console.log(x); }\nlet g=gen(); g.next(); g.next(10);" },
  usageDescription: "Interacción dinámica con el generador",
  usageCode: { lang: "js", content: "function* g(){ let val = yield; console.log(val); } let gen=g(); gen.next(); gen.next('test');" }
},
{
  id: 134,
  name: "134. for...of loop",
  description: "Iterar sobre elementos de iterable",
  code: { lang: "js", content: "let arr=[1,2,3];\nfor(let n of arr){ console.log(n); }" },
  usageDescription: "Más simple que for clásico para arrays y strings",
  usageCode: { lang: "js", content: "for(let c of 'hola') console.log(c);" }
},
{
  id: 135,
  name: "135. for...in loop",
  description: "Iterar sobre propiedades enumerables de objetos",
  code: { lang: "js", content: "let obj={a:1,b:2};\nfor(let k in obj){ console.log(k,obj[k]); }" },
  usageDescription: "Recorrer claves de un objeto",
  usageCode: { lang: "js", content: "for(let key in {x:10,y:20}) console.log(key);" }
},
{
  id: 136,
  name: "136. Object.keys / values / entries",
  description: "Obtener claves, valores o pares de objetos",
  code: { lang: "js", content: "let obj={a:1,b:2};\nconsole.log(Object.keys(obj));\nconsole.log(Object.values(obj));\nconsole.log(Object.entries(obj));" },
  usageDescription: "Procesar objetos como arrays",
  usageCode: { lang: "js", content: "Object.entries({x:10,y:20}).forEach(([k,v])=>console.log(k,v));" }
},
{
  id: 137,
  name: "137. Object.freeze",
  description: "Evitar modificaciones en objeto",
  code: { lang: "js", content: "let obj={a:1}; Object.freeze(obj); obj.a=2; console.log(obj.a);" },
  usageDescription: "Proteger objetos de cambios accidentales",
  usageCode: { lang: "js", content: "const config=Object.freeze({debug:true});" }
},
{
  id: 138,
  name: "138. Object.seal",
  description: "No permite agregar/eliminar propiedades, pero sí modificar existentes",
  code: { lang: "js", content: "let obj={a:1}; Object.seal(obj); obj.b=2; obj.a=3;\nconsole.log(obj);" },
  usageDescription: "Limitar estructura de objeto manteniendo cambios internos",
  usageCode: { lang: "js", content: "const user={}; Object.seal(user); user.name='Ana';" }
},
{
  id: 139,
  name: "139. Object.assign",
  description: "Copiar propiedades de objetos",
  code: { lang: "js", content: "let o1={a:1}; let o2={b:2}; let o3=Object.assign({},o1,o2);\nconsole.log(o3);" },
  usageDescription: "Fusionar objetos fácilmente",
  usageCode: { lang: "js", content: "Object.assign(o1,o2);" }
},
{
  id: 140,
  name: "140. JSON.stringify / parse",
  description: "Convertir objetos a string y viceversa",
  code: { lang: "js", content: "let obj={a:1}; let str=JSON.stringify(obj);\nconsole.log(str);\nconsole.log(JSON.parse(str));" },
  usageDescription: "Serializar y deserializar datos",
  usageCode: { lang: "js", content: "let data=JSON.parse('{\"x\":10}'); console.log(data.x);" }
},
{
  id: 141,
  name: "141. Intl.NumberFormat",
  description: "Formatear números según locale",
  code: { lang: "js", content: "let num = 123456.789;\nconsole.log(new Intl.NumberFormat('de-DE').format(num));" },
  usageDescription: "Mostrar números de manera localizada",
  usageCode: { lang: "js", content: "new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(1000);" }
},
{
  id: 142,
  name: "142. Intl.DateTimeFormat",
  description: "Formatear fechas según locale",
  code: { lang: "js", content: "let fecha=new Date();\nconsole.log(new Intl.DateTimeFormat('es-AR').format(fecha));" },
  usageDescription: "Mostrar fechas de manera localizada",
  usageCode: { lang: "js", content: "new Intl.DateTimeFormat('en-GB').format(new Date());" }
},
{
  id: 143,
  name: "143. Date object",
  description: "Crear y manipular fechas",
  code: { lang: "js", content: "let d=new Date();\nconsole.log(d);\nconsole.log(d.getFullYear());" },
  usageDescription: "Obtener año, mes, día y más",
  usageCode: { lang: "js", content: "let now=new Date(); console.log(now.getMonth()+1);" }
},
{
  id: 144,
  name: "144. Date methods (set / get)",
  description: "Modificar y leer componentes de fecha",
  code: { lang: "js", content: "let d=new Date(); d.setFullYear(2025);\nconsole.log(d.getFullYear());" },
  usageDescription: "Actualizar partes específicas de fecha",
  usageCode: { lang: "js", content: "d.setMonth(11); console.log(d.getMonth());" }
},
{
  id: 145,
  name: "145. Regular Expressions (RegExp)",
  description: "Patrones para buscar texto",
  code: { lang: "js", content: "let r=/\\d+/g;\nconsole.log('abc123'.match(r));" },
  usageDescription: "Validar o extraer información de strings",
  usageCode: { lang: "js", content: "'test456'.replace(/\\d+/,'X');" }
},
{
  id: 146,
  name: "146. String.match / replace / test",
  description: "Métodos de string para RegExp",
  code: { lang: "js", content: "let str='Hola123';\nconsole.log(str.match(/\\d+/));\nconsole.log(str.replace(/\\d+/,'X'));\nconsole.log(/123/.test(str));" },
  usageDescription: "Operar con patrones de texto fácilmente",
  usageCode: { lang: "js", content: "/abc/.test('abcdef');" }
},
{
  id: 147,
  name: "147. RegExp flags",
  description: "Modificar comportamiento de regex",
  code: { lang: "js", content: "let r=/a/gi;\nconsole.log('Aaa'.match(r));" },
  usageDescription: "Buscar sin distinguir mayúsculas, globalmente, etc.",
  usageCode: { lang: "js", content: "'abc'.replace(/A/i,'X');" }
},
{
  id: 148,
  name: "148. String.padStart / padEnd",
  description: "Rellenar strings a cierta longitud",
  code: { lang: "js", content: "'5'.padStart(3,'0');\n'5'.padEnd(3,'-');" },
  usageDescription: "Formatear strings uniformemente",
  usageCode: { lang: "js", content: "'abc'.padStart(5,'*');" }
},
{
  id: 149,
  name: "149. String.repeat",
  description: "Repetir un string varias veces",
  code: { lang: "js", content: "'ha'.repeat(3);" },
  usageDescription: "Generar patrones de texto rápidamente",
  usageCode: { lang: "js", content: "'x'.repeat(5);" }
},
{
  id: 150,
  name: "150. Error / try...catch",
  description: "Manejo de errores",
  code: { lang: "js", content: "try{ throw new Error('Oops'); } catch(e){ console.log(e.message); }" },
  usageDescription: "Controlar fallos sin romper la ejecución",
  usageCode: { lang: "js", content: "try{ JSON.parse('mal'); } catch(e){ console.log('Error'); }" }
},
{
  id: 151,
  name: "151. Custom Error",
  description: "Crear errores personalizados",
  code: { lang: "js", content: "class MiError extends Error { constructor(msg){ super(msg); this.name='MiError'; } }\nthrow new MiError('Algo falló');" },
  usageDescription: "Definir tipos de error específicos",
  usageCode: { lang: "js", content: "try { throw new MiError('Ups'); } catch(e){ console.log(e.name, e.message); }" }
},
{
  id: 152,
  name: "152. console.table",
  description: "Mostrar arrays u objetos como tabla",
  code: { lang: "js", content: "let arr=[{name:'Ana',age:25},{name:'Luis',age:30}];\nconsole.table(arr);" },
  usageDescription: "Visualizar datos estructurados fácilmente",
  usageCode: { lang: "js", content: "console.table({a:1,b:2,c:3});" }
},
{
  id: 153,
  name: "153. console.group / groupEnd",
  description: "Agrupar logs en consola",
  code: { lang: "js", content: "console.group('Grupo'); console.log('Uno'); console.log('Dos'); console.groupEnd();" },
  usageDescription: "Organizar información en la consola",
  usageCode: { lang: "js", content: "console.groupCollapsed('Oculto'); console.log('Mensaje'); console.groupEnd();" }
},
{
  id: 154,
  name: "154. console.assert",
  description: "Mostrar mensaje solo si la condición es falsa",
  code: { lang: "js", content: "console.assert(1===2,'No coincide');" },
  usageDescription: "Depuración rápida",
  usageCode: { lang: "js", content: "console.assert('a'==='a','Error');" }
},
{
  id: 155,
  name: "155. Destructuring nested",
  description: "Extraer valores de objetos anidados",
  code: { lang: "js", content: "let obj={user:{name:'Ana',age:25}};\nlet {user:{name,age}}=obj;\nconsole.log(name,age);" },
  usageDescription: "Acceder fácilmente a valores profundos",
  usageCode: { lang: "js", content: "let {user:{age}}=obj; console.log(age);" }
},
{
  id: 156,
  name: "156. Destructuring arrays",
  description: "Asignar variables desde arrays",
  code: { lang: "js", content: "let arr=[1,2,3]; let [a,b]=arr; console.log(a,b);" },
  usageDescription: "Extraer elementos de manera rápida",
  usageCode: { lang: "js", content: "let [first,,third]=arr; console.log(first,third);" }
},
{
  id: 157,
  name: "157. Destructuring with defaults",
  description: "Valores por defecto en destructuring",
  code: { lang: "js", content: "let {x=10,y=20}={x:5}; console.log(x,y);" },
  usageDescription: "Evitar undefined al extraer valores",
  usageCode: { lang: "js", content: "let [a=1,b=2]=[undefined,5]; console.log(a,b);" }
},
{
  id: 158,
  name: "158. Function default parameters",
  description: "Valores por defecto para parámetros",
  code: { lang: "js", content: "function saludar(nombre='Anonimo'){ console.log('Hola',nombre); }\nsaludar(); saludar('Ana');" },
  usageDescription: "Evitar chequear undefined dentro de la función",
  usageCode: { lang: "js", content: "function suma(a=0,b=0){ return a+b; } console.log(suma(5));" }
},
{
  id: 159,
  name: "159. Function rest parameters",
  description: "Recoger múltiples argumentos en un array",
  code: { lang: "js", content: "function suma(...nums){ return nums.reduce((a,b)=>a+b,0); }\nconsole.log(suma(1,2,3));" },
  usageDescription: "Funciones flexibles que aceptan N argumentos",
  usageCode: { lang: "js", content: "function concatStrings(...strs){ return strs.join('-'); }" }
},
{
  id: 160,
  name: "160. Function spread arguments",
  description: "Expandir array en argumentos",
  code: { lang: "js", content: "let nums=[1,2,3];\nconsole.log(Math.max(...nums));" },
  usageDescription: "Pasar arrays como argumentos individuales",
  usageCode: { lang: "js", content: "console.log(Math.min(...[10,5,8]));" }
},
{
  id: 161,
  name: "161. Arrow functions",
  description: "Sintaxis corta de funciones",
  code: { lang: "js", content: "const suma=(a,b)=>a+b;\nconsole.log(suma(2,3));" },
  usageDescription: "Funciones compactas y claras",
  usageCode: { lang: "js", content: "let square = n => n*n; console.log(square(5));" }
},
{
  id: 162,
  name: "162. Arrow function with no parentheses",
  description: "Cuando solo hay un parámetro",
  code: { lang: "js", content: "const doble=n=>n*2;\nconsole.log(doble(4));" },
  usageDescription: "Simplificar aún más funciones de un solo argumento",
  usageCode: { lang: "js", content: "let greet=name=>`Hola ${name}`; console.log(greet('Ana'));" }
},
{
  id: 163,
  name: "163. Arrow function returning object",
  description: "Envolver objeto en paréntesis",
  code: { lang: "js", content: "const crearUser=id=>({id,name:'Anonimo'});\nconsole.log(crearUser(1));" },
  usageDescription: "Evitar confundir llaves con bloque de función",
  usageCode: { lang: "js", content: "const obj=()=>({a:1}); console.log(obj());" }
},
{
  id: 164,
  name: "164. Template literals",
  description: "Interpolar variables en strings",
  code: { lang: "js", content: "let name='Ana'; console.log(`Hola ${name}`);" },
  usageDescription: "Evitar concatenaciones con +",
  usageCode: { lang: "js", content: "let x=5; let y=10; console.log(`Suma: ${x+y}`);" }
},
{
  id: 165,
  name: "165. Template literals multiline",
  description: "Strings de múltiples líneas",
  code: { lang: "js", content: "let multi=`Linea1\nLinea2\nLinea3`;\nconsole.log(multi);" },
  usageDescription: "Mejor legibilidad sin \\n",
  usageCode: { lang: "js", content: "console.log(`Primera\nSegunda\nTercera`);" }
},
{
  id: 166,
  name: "166. Tagged template literals",
  description: "Procesar template strings con función",
  code: { lang: "js", content: "function tag(strings,...values){ return strings[0]+values[0]+'!'; }\nlet msg=tag`Hola ${'Ana'}`;\nconsole.log(msg);" },
  usageDescription: "Customizar interpolaciones",
  usageCode: { lang: "js", content: "function t(s,...v){ return v.join('-'); } console.log(t`1${2}3${4}`);" }
},
{
  id: 167,
  name: "167. String.includes",
  description: "Verificar si contiene substring",
  code: { lang: "js", content: "'Hola mundo'.includes('mundo');" },
  usageDescription: "Búsqueda sencilla sin regex",
  usageCode: { lang: "js", content: "'abc'.includes('b');" }
},
{
  id: 168,
  name: "168. String.startsWith / endsWith",
  description: "Verificar inicio o fin del string",
  code: { lang: "js", content: "'Hola mundo'.startsWith('Ho'); 'Hola mundo'.endsWith('do');" },
  usageDescription: "Validar formatos de texto",
  usageCode: { lang: "js", content: "'test.js'.endsWith('.js');" }
},
{
  id: 169,
  name: "169. String.trim / trimStart / trimEnd",
  description: "Eliminar espacios innecesarios",
  code: { lang: "js", content: "'  Hola  '.trim(); '  Hola  '.trimStart(); '  Hola  '.trimEnd();" },
  usageDescription: "Limpiar strings antes de procesarlos",
  usageCode: { lang: "js", content: "'  test  '.trim();" }
},
{
  id: 170,
  name: "170. String.split / join",
  description: "Separar y unir strings",
  code: { lang: "js", content: "'a,b,c'.split(','); ['a','b','c'].join('-');" },
  usageDescription: "Convertir entre strings y arrays",
  usageCode: { lang: "js", content: "'1 2 3'.split(' ');" }
},
{
  id: 171,
  name: "171. Array.map",
  description: "Transformar cada elemento",
  code: { lang: "js", content: "[1,2,3].map(n=>n*2);" },
  usageDescription: "Generar nuevos arrays sin mutar",
  usageCode: { lang: "js", content: "['a','b'].map(c=>c.toUpperCase());" }
},
{
  id: 172,
  name: "172. Array.filter",
  description: "Filtrar elementos según condición",
  code: { lang: "js", content: "[1,2,3,4].filter(n=>n%2===0);" },
  usageDescription: "Seleccionar elementos deseados",
  usageCode: { lang: "js", content: "['Ana','Luis'].filter(n=>n.length>3);" }
},
{
  id: 173,
  name: "173. Array.reduce",
  description: "Reducir array a un valor",
  code: { lang: "js", content: "[1,2,3,4].reduce((a,b)=>a+b,0);" },
  usageDescription: "Acumular resultados de arrays",
  usageCode: { lang: "js", content: "['a','b','c'].reduce((acc,v)=>acc+v,'');" }
},
{
  id: 174,
  name: "174. Array.forEach",
  description: "Iterar sin retorno",
  code: { lang: "js", content: "[1,2,3].forEach(n=>console.log(n));" },
  usageDescription: "Realizar acciones sobre cada elemento",
  usageCode: { lang: "js", content: "['x','y'].forEach(c=>console.log(c));" }
},
{
  id: 175,
  name: "175. Array.find / findIndex",
  description: "Buscar elemento o su índice",
  code: { lang: "js", content: "[1,2,3].find(n=>n>1); [1,2,3].findIndex(n=>n>1);" },
  usageDescription: "Localizar elementos fácilmente",
  usageCode: { lang: "js", content: "['a','b','c'].findIndex(x=>x==='b');" }
},
{
  id: 176,
  name: "176. Array.some / every",
  description: "Verificar condición parcial o total",
  code: { lang: "js", content: "[1,2,3].some(n=>n>2); [1,2,3].every(n=>n>0);" },
  usageDescription: "Chequear arrays con condiciones",
  usageCode: { lang: "js", content: "[].every(x=>x); [].some(x=>x);" }
},
{
  id: 177,
  name: "177. Array.includes",
  description: "Saber si contiene valor",
  code: { lang: "js", content: "[1,2,3].includes(2);" },
  usageDescription: "Búsqueda simple",
  usageCode: { lang: "js", content: "['a','b'].includes('b');" }
},
{
  id: 178,
  name: "178. Array.flat / flatMap",
  description: "Aplanar arrays",
  code: { lang: "js", content: "[[1,2],[3,4]].flat(); [1,2,3,4].flatMap(n=>[n,n*2]);" },
  usageDescription: "Simplificar arrays anidados",
  usageCode: { lang: "js", content: "[[1,[2]]].flat(2);" }
},
{
  id: 179,
  name: "179. Array.concat",
  description: "Unir arrays",
  code: { lang: "js", content: "[1,2].concat([3,4]);" },
  usageDescription: "Fusionar arrays sin mutarlos",
  usageCode: { lang: "js", content: "['a'].concat(['b','c']);" }
},
{
  id: 180,
  name: "180. Array.slice / splice",
  description: "Copiar o modificar arrays",
  code: { lang: "js", content: "[1,2,3,4].slice(1,3); let a=[1,2,3]; a.splice(1,1,'x');" },
  usageDescription: "Obtener subarrays o reemplazar elementos",
  usageCode: { lang: "js", content: "let arr=[1,2,3]; arr.splice(0,1); console.log(arr);" }
},
{
  id: 181,
  name: "181. Array.reverse / sort",
  description: "Invertir o ordenar arrays",
  code: { lang: "js", content: "[1,3,2].sort(); [1,2,3].reverse();" },
  usageDescription: "Manipular orden de elementos",
  usageCode: { lang: "js", content: "['b','a'].sort();" }
},
{
  id: 182,
  name: "182. Array.findLast / findLastIndex",
  description: "Buscar último elemento que cumple condición",
  code: { lang: "js", content: "[1,2,3,4].findLast(n=>n<4); [1,2,3,4].findLastIndex(n=>n<4);" },
  usageDescription: "Obtener últimos coincidencias",
  usageCode: { lang: "js", content: "[5,6,7,8].findLast(n=>n>5);" }
},
{
  id: 183,
  name: "183. Array.at",
  description: "Acceder por índice, incluso negativo",
  code: { lang: "js", content: "[10,20,30].at(1); [10,20,30].at(-1);" },
  usageDescription: "Simplificar acceso a elementos finales",
  usageCode: { lang: "js", content: "['a','b','c'].at(-2);" }
},
{
  id: 184,
  name: "184. WeakRef",
  description: "Referencia débil a objeto",
  code: { lang: "js", content: "let obj={x:10}; let ref=new WeakRef(obj);\nconsole.log(ref.deref().x);" },
  usageDescription: "Evitar retención de memoria innecesaria",
  usageCode: { lang: "js", content: "obj=null; console.log(ref.deref());" }
},
{
  id: 185,
  name: "185. FinalizationRegistry",
  description: "Ejecutar callback al recolectar objeto",
  code: { lang: "js", content: "let reg = new FinalizationRegistry(()=>console.log('Objeto GC')); let obj={}; reg.register(obj);\nobj=null;" },
  usageDescription: "Liberar recursos cuando objeto es eliminado",
  usageCode: { lang: "js", content: "// Callback se llamará después de GC" }
},
{
  id: 186,
  name: "186. Proxy",
  description: "Interceptar operaciones sobre objetos",
  code: { lang: "js", content: "let p = new Proxy({x:10},{ get:(t,k)=>k in t?t[k]:42 });\nconsole.log(p.x); console.log(p.y);" },
  usageDescription: "Controlar acceso y comportamiento de objetos",
  usageCode: { lang: "js", content: "p.z=5; console.log(p.z);" }
},
{
  id: 187,
  name: "187. Reflect",
  description: "Operaciones de bajo nivel sobre objetos",
  code: { lang: "js", content: "let obj={a:1}; console.log(Reflect.get(obj,'a')); Reflect.set(obj,'b',2); console.log(obj);" },
  usageDescription: "Manipular objetos de manera segura",
  usageCode: { lang: "js", content: "Reflect.deleteProperty(obj,'a'); console.log(obj);" }
},
{
  id: 188,
  name: "188. Promise.all",
  description: "Esperar varias promesas",
  code: { lang: "js", content: "Promise.all([Promise.resolve(1),Promise.resolve(2)]).then(console.log);" },
  usageDescription: "Ejecutar cuando todas se resuelvan",
  usageCode: { lang: "js", content: "Promise.all([fetch(url1),fetch(url2)]).then(res=>console.log(res));" }
},
{
  id: 189,
  name: "189. Promise.race",
  description: "Se resuelve con la primera promesa",
  code: { lang: "js", content: "Promise.race([new Promise(r=>setTimeout(()=>r(1),1000)), new Promise(r=>setTimeout(()=>r(2),500))]).then(console.log);" },
  usageDescription: "Obtener resultado más rápido",
  usageCode: { lang: "js", content: "Promise.race([fetch(url1),fetch(url2)]).then(res=>console.log(res));" }
},
{
  id: 190,
  name: "190. Promise.allSettled",
  description: "Esperar todas las promesas y conocer su estado",
  code: { lang: "js", content: "Promise.allSettled([Promise.resolve(1),Promise.reject('err')]).then(console.log);" },
  usageDescription: "Revisar éxito/fallo de varias promesas",
  usageCode: { lang: "js", content: "Promise.allSettled([fetch(url1),fetch(url2)]).then(res=>console.log(res));" }
},
{
  id: 191,
  name: "191. Promise.any",
  description: "Se resuelve con la primera promesa exitosa",
  code: { lang: "js", content: "Promise.any([Promise.reject('err'),Promise.resolve(2)]).then(console.log);" },
  usageDescription: "Ignorar fallos y esperar un éxito",
  usageCode: { lang: "js", content: "Promise.any([fetch('bad'),fetch(url)]).then(console.log);" }
},
{
  id: 192,
  name: "192. GlobalThis",
  description: "Referencia al objeto global",
  code: { lang: "js", content: "console.log(globalThis);" },
  usageDescription: "Acceder al scope global de manera uniforme",
  usageCode: { lang: "js", content: "globalThis.miVar=10; console.log(miVar);" }
},
{
  id: 193,
  name: "193. Optional chaining",
  description: "Acceder propiedades sin errores",
  code: { lang: "js", content: "let obj={a:{b:10}};\nconsole.log(obj?.a?.b); console.log(obj?.c?.d);" },
  usageDescription: "Evitar errores si una propiedad no existe",
  usageCode: { lang: "js", content: "let x=undefined; console.log(x?.prop);" }
},
{
  id: 194,
  name: "194. Nullish coalescing",
  description: "Valor por defecto si null o undefined",
  code: { lang: "js", content: "let x=null; console.log(x ?? 5);" },
  usageDescription: "Evitar falsy inesperados",
  usageCode: { lang: "js", content: "let y=0; console.log(y ?? 10);" }
},
{
  id: 195,
  name: "195. Logical assignment operators",
  description: "Asignación con operadores lógicos",
  code: { lang: "js", content: "let a=1; a ||= 5; let b=0; b &&= 10; console.log(a,b);" },
  usageDescription: "Simplificar código condicional",
  usageCode: { lang: "js", content: "let x; x ??=10; console.log(x);" }
},
{
  id: 196,
  name: "196. BigInt",
  description: "Números enteros grandes",
  code: { lang: "js", content: "let big = 9007199254740991n + 1n;\nconsole.log(big);" },
  usageDescription: "Evitar overflow en enteros grandes",
  usageCode: { lang: "js", content: "console.log(10n*2n);" }
},
{
  id: 197,
  name: "197. Dynamic import",
  description: "Importar módulos dinámicamente",
  code: { lang: "js", content: "import('./mod.js').then(m=>m.func());" },
  usageDescription: "Cargar código bajo demanda",
  usageCode: { lang: "js", content: "const mod = await import('./mod.js'); mod.func();" }
},
{
  id: 198,
  name: "198. Top-level await",
  description: "Usar await fuera de funciones async",
  code: { lang: "js", content: "let data = await fetch('/data.json').then(r=>r.json()); console.log(data);" },
  usageDescription: "Simplifica scripts modernos",
  usageCode: { lang: "js", content: "const res = await fetch(url).then(r=>r.text());" }
},
{
  id: 199,
  name: "199. Import.meta",
  description: "Información del módulo actual",
  code: { lang: "js", content: "console.log(import.meta.url);" },
  usageDescription: "Acceder a la ruta y metadatos del módulo",
  usageCode: { lang: "js", content: "console.log(import.meta.env);" }
},
{
  id: 200,
  name: "200. Module namespace exports",
  description: "Exportar todo desde un módulo",
  code: { lang: "js", content: "export * from './utils.js';" },
  usageDescription: "Reexportar utilidades desde un solo punto",
  usageCode: { lang: "js", content: "import * as utils from './index.js';" }
},


];

export default cards;
