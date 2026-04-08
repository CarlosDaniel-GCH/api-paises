const banderas = document.getElementById('banderas');
const query = new URLSearchParams(window.location.search);
const params = query.get('name');

document.addEventListener('DOMContentLoaded', e => {
    fetchData();
})

const fetchData = async () => {
    try{
        const res = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,population,capital,region');
        const data = await res.json();
        const filtroData = data.filter(item => item.name.common === params)

        banderillas(filtroData);

    }catch (error){
        console.error('Error al cargar la data');
        return;
    }
}

const banderillas = data => {
    let elementos = ''
    data.forEach(item => {
        elementos += `
            <article class="card">
            <img src="${item.flags.png}" alt="" class="img-fluid">
            <div class="card-content">
                <h3>${item.name.common}</h3>
                <p>
                    <b>Population</b> ${item.population}
                </p>
                <p>
                    <b>Capital:</b> ${item.capital}
                </p>
                <p>
                    <b>Region:</b> ${item.region}
                </p>
                <button class="btn-info" onclick="window.location.href='index.html'">Volver...</button>
            </div>
            </article>
        `
    });
    banderas.innerHTML = elementos;
}