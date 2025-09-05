function calcular() {
    let a = parseFloat(document.getElementById("a").value);
    let b = parseFloat(document.getElementById("b").value);
    let c = parseFloat(document.getElementById("c").value);
    let resultado = document.getElementById("resultado");

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
        resultado.textContent = "Por favor, ingrese todos los valores.";
        return;
    }

    if (a === 0) {
        resultado.textContent = "El valor de 'a' no puede ser 0 (no sería una cuadrática).";
        return;
    }

    let discriminante = b * b - 4 * a * c;

    if (discriminante > 0) {
        let x1 = (-b + Math.sqrt(discriminante)) / (2 * a);
        let x2 = (-b - Math.sqrt(discriminante)) / (2 * a);
        resultado.textContent = `Las raíces son reales y distintas: x₁ = ${x1.toFixed(2)}, x₂ = ${x2.toFixed(2)}`;
    } else if (discriminante === 0) {
        let x = -b / (2 * a);
        resultado.textContent = `Las raíces son reales e iguales: x₁ = x₂ = ${x.toFixed(2)}`;
    } else {
        let real = (-b / (2 * a)).toFixed(2);
        let imaginaria = (Math.sqrt(-discriminante) / (2 * a)).toFixed(2);
        resultado.textContent = `Las raíces son complejas: x₁ = ${real} + ${imaginaria}i, x₂ = ${real} - ${imaginaria}i`;
    }
}