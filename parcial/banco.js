class Nodo {

    constructor(valor) {
        this.valor = valor;
        this.siguiente = null;
    }
}

class Pila {

    constructor() {
        this.cima = null;
        this.tamaño = 0;
    }

    apilar(valor) {

        const newNodo = new Nodo(valor);

        newNodo.siguiente = this.cima;

        this.cima = newNodo;

        this.tamaño++;
    }

    desapilar() {

        if (this.estaVacia()) {
            return null;
        }

        const valor = this.cima.valor;

        this.cima = this.cima.siguiente;

        this.tamaño--;

        return valor;
    }

    estaVacia() {
        return this.cima === null;
    }

    tamano() {
        return this.tamaño;
    }
}



// ================= BANCO =================

class Banco {

    constructor(nombreUsuario) {

        this.nombreUsuario = nombreUsuario;

        this.saldo = 0;

        this.historial = new Pila();
    }


    obtenerFecha() {

        const fecha = new Date();

        return fecha.toLocaleString();
    }


    depositar(monto) {

        if (monto <= 0) {

            alert("Monto inválido");

            return;
        }

        this.saldo += monto;

        this.historial.apilar({

            tipo: "deposito",

            monto: monto,

            fecha: this.obtenerFecha(),

            mensaje: `✅ Depósito de $${monto}`
        });
    }


    retirar(monto) {

        if (monto <= 0) {

            alert("Monto inválido");

            return;
        }

        if (monto > this.saldo) {

            alert("Fondos insuficientes");

            return;
        }

        this.saldo -= monto;

        this.historial.apilar({

            tipo: "retiro",

            monto: monto,

            fecha: this.obtenerFecha(),

            mensaje: `❌ Retiro de $${monto}`
        });
    }


    deshacer() {

        if (this.historial.estaVacia()) {

            alert("No hay movimientos para deshacer");

            return;
        }

        const ultimoMovimiento = this.historial.desapilar();


        if (ultimoMovimiento.tipo === "deposito") {

            this.saldo -= ultimoMovimiento.monto;

            alert(
                `Se deshizo el depósito de $${ultimoMovimiento.monto}`
            );
        }

        else if (ultimoMovimiento.tipo === "retiro") {

            this.saldo += ultimoMovimiento.monto;

            alert(
                `Se deshizo el retiro de $${ultimoMovimiento.monto}`
            );
        }
    }
}