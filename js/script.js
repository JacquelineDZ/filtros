const app = Vue.createApp({
    data() {
        return {
            titulo: 'Proyecto Vue - Mascotas',
            subtitulo: 'PetMachat',
            especie: '',
            pesoMin: 1,
            nombre: 'Jacqueline Duran Zuñiga',
            mensaje: 'Hoy es: ' + new Date().toLocaleString(),
            usuario: {
                latitud: 10,
                longitud: 10
            },
            mascotas: [
                { nombre: 'Firulais', especie: 'perro', peso: 20, latitud: 10.02, longitud: 10.01 },
                { nombre: 'Michi', especie: 'gato', peso: 5, latitud: 10.5, longitud: 10.5 },
                { nombre: 'Iggy', especie: 'iguana', peso: 3, latitud: 10.01, longitud: 10.01 },
                { nombre: 'Rex', especie: 'perro', peso: 15, latitud: 11, longitud: 11 }
            ]
        }
    },

    computed: {
        mascotasFiltradas() {
            return this.mascotas.filter(m => {
                return (
                    this.distancia(m) &&
                    (this.especie === '' || m.especie === this.especie) &&
                    m.peso >= this.pesoMin
                )
            })
        }
    },

    methods: {
        distancia(mascota) {
            let diferenciaLat = Math.abs(mascota.latitud - this.usuario.latitud);
            let diferenciaLon = Math.abs(mascota.longitud - this.usuario.longitud);

            if (diferenciaLat <= 1.0 && diferenciaLon <= 1.0) {
                return true;
            } else {
                return false;
            }
        }
    }
});

app.mount('#app');