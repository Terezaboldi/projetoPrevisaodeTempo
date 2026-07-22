// Linha 1: Base de dados estruturada com Países, Estados e Cidades com coordenadas
const locationData = {
// Linha 2: Cadastro do Brasil
    BR: {
// Linha 3: Nome legível do país
        name: "Brasil",
// Linha 4: Mapeamento dos estados do Brasil
        states: {
// Linha 5: Estado de São Paulo
            SP: { name: "São Paulo", cities: [{ name: "São Paulo", lat: -23.5505, lon: -46.6333 }, { name: "Campinas", lat: -22.9056, lon: -47.0608 }] },
// Linha 6: Estado do Rio de Janeiro
            RJ: { name: "Rio de Janeiro", cities: [{ name: "Rio de Janeiro", lat: -22.9068, lon: -43.1729 }, { name: "Niterói", lat: -22.8833, lon: -43.1036 }] },
// Linha 7: Estado de Minas Gerais
            MG: { name: "Minas Gerais", cities: [{ name: "Belo Horizonte", lat: -19.9208, lon: -43.9378 }] }
// Linha 8: Fechamento dos estados do Brasil
        }
// Linha 9: Fechamento do objeto BR
    },
// Linha 10: Cadastro dos Estados Unidos
    US: {
// Linha 11: Nome legível do país
        name: "Estados Unidos",
// Linha 12: Mapeamento dos estados dos EUA
        states: {
// Linha 13: Estado da Califórnia
            CA: { name: "Califórnia", cities: [{ name: "Los Angeles", lat: 34.0522, lon: -118.2437 }, { name: "San Francisco", lat: 37.7749, lon: -122.4194 }] },
// Linha 14: Estado de Nova York
            NY: { name: "Nova York", cities: [{ name: "Nova York", lat: 40.7128, lon: -74.0060 }] }
// Linha 15: Fechamento dos estados dos EUA
        }
// Linha 16: Fechamento do objeto US
    },
// Linha 17: Cadastro de Portugal
    PT: {
// Linha 18: Nome legível do país
        name: "Portugal",
// Linha 19: Mapeamento dos distritos/estados de Portugal
        states: {
// Linha 20: Distrito de Lisboa
            LIS: { name: "Lisboa", cities: [{ name: "Lisboa", lat: 38.7223, lon: -9.1393 }] },
// Linha 21: Distrito do Porto
            OPO: { name: "Porto", cities: [{ name: "Porto", lat: 41.1579, lon: -8.6291 }] }
// Linha 22: Fechamento dos estados de Portugal
        }
// Linha 23: Fechamento do objeto PT
    }
// Linha 24: Fechamento da estrutura global de locais
};

// Linha 26: Captura do elemento select de país
const selectCountry = document.getElementById('select-country');
// Linha 27: Captura do elemento select de estado
const selectState = document.getElementById('select-state');
// Linha 28: Captura do elemento select de cidade
const selectCity = document.getElementById('select-city');
// Linha 29: Elemento visual de exibição da temperatura
const tempDisplay = document.getElementById('current-temp');
// Linha 30: Elemento de descrição do clima
const weatherDesc = document.getElementById('weather-description');
// Linha 31: Elemento com o nome da cidade selecionada
const cityNameDisplay = document.getElementById('city-name');
// Linha 32: Container para o gradiente animado de fundo
const bgAnimation = document.getElementById('bg-animation');
// Linha 33: Elemento da imagem ilustrativa do tempo
const weatherIcon = document.getElementById('weather-icon');

// Linha 35: Guarda a referência do gráfico ativo do Chart.js
let forecastChartInstance = null;

// Linha 38: Inicialização da página e preenchimento do primeiro select
document.addEventListener('DOMContentLoaded', () => {
// Linha 40: Itera sobre os países cadastrados para preencher o combobox
    Object.keys(locationData).forEach(code => {
// Linha 42: Cria elemento option
        const opt = document.createElement('option');
// Linha 44: Define o valor com o código ISO (BR, US, PT)
        opt.value = code;
// Linha 46: Define o texto visível com o nome do país
        opt.textContent = locationData[code].name;
// Linha 48: Adiciona a opção no select de países
        selectCountry.appendChild(opt);
// Linha 50: Fim do foreach de países
    });
// Linha 52: Fim do listener do DOMContentLoaded
});

// Linha 55: Event listener disparado ao selecionar um País
selectCountry.addEventListener('change', (e) => {
// Linha 57: Pega o código do país selecionado
    const countryCode = e.target.value;
// Linha 59: Reseta o dropdown de estados
    selectState.innerHTML = '<option value="">Selecione o Estado</option>';
// Linha 61: Reseta o dropdown de cidades
    selectCity.innerHTML = '<option value="">Selecione a Cidade</option>';
// Linha 63: Desabilita a cidade até selecionar o estado
    selectCity.disabled = true;

// Linha 66: Se nenhum país válido for selecionado, encerra
    if (!countryCode) {
// Linha 68: Desabilita o combo de estado
        selectState.disabled = true;
// Linha 70: Retorna da função
        return;
// Linha 72: Fim do if de verificação
    }

// Linha 75: Obtém os estados correspondentes ao país selecionado
    const states = locationData[countryCode].states;
// Linha 77: Percorre os estados do país
    Object.keys(states).forEach(stCode => {
// Linha 79: Cria elemento de opção para o estado
        const opt = document.createElement('option');
// Linha 81: Define o valor da option como a chave do estado
        opt.value = stCode;
// Linha 83: Define o texto visível como o nome do estado
        opt.textContent = states[stCode].name;
// Linha 85: Adiciona a opção ao select de estados
        selectState.appendChild(opt);
// Linha 87: Fim da iteração de estados
    });
// Linha 89: Habilita o select de estados para interação
    selectState.disabled = false;
// Linha 91: Fim do evento de mudança de país
});

// Linha 94: Event listener disparado ao selecionar um Estado
selectState.addEventListener('change', (e) => {
// Linha 96: Pega o código do estado selecionado
    const stateCode = e.target.value;
// Linha 98: Pega o código do país atualmente selecionado
    const countryCode = selectCountry.value;
// Linha 100: Reseta o dropdown de cidades
    selectCity.innerHTML = '<option value="">Selecione a Cidade</option>';

// Linha 103: Se nenhum estado for selecionado, desabilita a cidade
    if (!stateCode) {
// Linha 105: Desabilita o combo de cidade
        selectCity.disabled = true;
// Linha 107: Retorna da função
        return;
// Linha 109: Fim da validação
    }

// Linha 112: Obtém as cidades cadastradas naquele estado
    const cities = locationData[countryCode].states[stateCode].cities;
// Linha 114: Percorre cada cidade cadastrada
    cities.forEach(city => {
// Linha 116: Cria uma nova opção HTML
        const opt = document.createElement('option');
// Linha 118: Grava latitude, longitude e nome da cidade no valor serializado JSON
        opt.value = JSON.stringify({ lat: city.lat, lon: city.lon, name: city.name });
// Linha 120: Define o nome visível da cidade na opção
        opt.textContent = city.name;
// Linha 122: Adiciona a opção no select de cidade
        selectCity.appendChild(opt);
// Linha 124: Fim da iteração das cidades
    });
// Linha 126: Habilita o select de cidades
    selectCity.disabled = false;
// Linha 128: Fim do evento de seleção de estado
});

// Linha 131: Event listener disparado ao selecionar a Cidade
selectCity.addEventListener('change', (e) => {
// Linha 133: Valida se há um valor selecionado
    if (!e.target.value) return;
// Linha 135: Extrai as coordenadas e nome a partir do JSON da opção
    const { lat, lon, name } = JSON.parse(e.target.value);
// Linha 137: Atualiza o cabeçalho com o nome da cidade selecionada
    cityNameDisplay.textContent = name;
// Linha 139: Dispara a busca meteorológica via API
    getWeatherData(lat, lon);
// Linha 141: Fim do evento de seleção de cidade
});

// Linha 144: Função assíncrona para buscar dados de previsão na API Open-Meteo
async function getWeatherData(lat, lon) {
// Linha 146: [REQUISITION API FORECAST OPEN-METEO] Monta a URL de chamada da API Open-Meteo
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto`;

// Linha 149: Bloco try/catch para tratamento de erros HTTP
    try {
// Linha 151: [REQUISITION API FETCH FORECAST] Dispara a requisição HTTP GET usando fetch()
        const res = await fetch(weatherUrl);
// Linha 153: Converte o fluxo da resposta HTTP para o formato JSON
        const data = await res.json();

// Linha 156: Arredonda a temperatura atual obtida da resposta
        const currentTemp = Math.round(data.current.temperature_2m);
// Linha 158: Obtém o código WMO que indica o tempo meteorológico
        const wCode = data.current.weather_code;

// Linha 161: Atualiza o número de temperatura no HTML
        tempDisplay.textContent = currentTemp;
// Linha 163: Atualiza o plano de fundo e imagem com base no código meteorológico
        updateWeatherUI(wCode);

// Linha 166: Converte as datas da previsão para os nomes dos dias da semana em português
        const labels = data.daily.time.map(t => new Date(t).toLocaleDateString('pt-BR', { weekday: 'short' }));
// Linha 168: Extrai a lista de temperaturas máximas dos próximos 7 dias
        const maxTemps = data.daily.temperature_2m_max;
// Linha 170: Extrai a lista de temperaturas mínimas dos próximos 7 dias
        const minTemps = data.daily.temperature_2m_min;

// Linha 173: Executa a renderização do gráfico Chart.js
        renderChart(labels, maxTemps, minTemps);

// Linha 176: Captura eventuais erros de rede ou processamento
    } catch (error) {
// Linha 178: Exibe o erro no console
        console.error("Erro na requisição à API Open-Meteo:", error);
// Linha 180: Fim do bloco try-catch
    }
// Linha 182: Fim da função getWeatherData
}

// Linha 185: Atualiza o tema, foto e descrição conforme os códigos WMO da Open-Meteo
function updateWeatherUI(code) {
// Linha 187: Define valores padrão para céu limpo / ensolarado
    let desc = "Ensolarado / Limpo";
// Linha 189: Classe CSS para o fundo ensolarado
    let bgClass = "bg-sunny";
// Linha 191: Imagem padrão para clima limpo
    let imageUrl = "https://images.unsplash.com/photo-1601297183305-6df142704ea2?w=400";

// Linha 194: Trata o grupo de códigos WMO para tempo nublado (1, 2, 3)
    if (code >= 1 && code <= 3) {
// Linha 196: Descrição do clima nublado
        desc = "Parcialmente Nublado";
// Linha 198: Classe CSS correspondente
        bgClass = "bg-cloudy";
// Linha 200: URL da foto para tempo nublado
        imageUrl = "https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=400";
// Linha 202: Trata os códigos WMO para chuva ou garoa (>= 51)
    } else if (code >= 51) {
// Linha 204: Descrição de tempo chuvoso
        desc = "Chuvoso";
// Linha 206: Classe CSS correspondente
        bgClass = "bg-rainy";
// Linha 208: URL da foto para tempo chuvoso
        imageUrl = "https://images.unsplash.com/photo-1519692933481-e162a57d6721?w=400";
// Linha 210: Fim do encadeamento condicional
    }

// Linha 213: Aplica a nova classe animada no container de fundo
    bgAnimation.className = "bg-container " + bgClass;
// Linha 215: Escreve a descrição do tempo no elemento HTML
    weatherDesc.textContent = desc;
// Linha 217: Atualiza o atributo src do campo de imagem
    weatherIcon.src = imageUrl;
// Linha 219: Fim da função updateWeatherUI
}

// Linha 222: Desenha o gráfico de linha de 7 dias com Chart.js
function renderChart(labels, maxData, minData) {
// Linha 224: Obtém o contexto 2D do elemento Canvas
    const ctx = document.getElementById('forecastChart').getContext('2d');

// Linha 227: Destrói instância prévia do gráfico para evitar sobreposição ao trocar de cidade
    if (forecastChartInstance) {
// Linha 229: Executa o método destroy
        forecastChartInstance.destroy();
// Linha 231: Fim do if de destruição
    }

// Linha 234: Instancia o novo gráfico do Chart.js
    forecastChartInstance = new Chart(ctx, {
// Linha 236: Define o tipo de gráfico como linha
        type: 'line',
// Linha 238: Configura os dados do gráfico
        data: {
// Linha 240: Rótulos do eixo X (Dias da semana)
            labels: labels,
// Linha 242: Define os datasets (Mínimas e Máximas)
            datasets: [
// Linha 244: Dataset para temperaturas máximas
                {
                    label: 'Máx (°C)',
                    data: maxData,
                    borderColor: '#f87171',
                    backgroundColor: 'rgba(248, 113, 113, 0.2)',
                    fill: true,
                    tension: 0.35
                },
// Linha 253: Dataset para temperaturas mínimas
                {
                    label: 'Mín (°C)',
                    data: minData,
                    borderColor: '#38bdf8',
                    backgroundColor: 'rgba(56, 189, 248, 0.2)',
                    fill: true,
                    tension: 0.35
                }
// Linha 262: Fim dos datasets
            ]
// Linha 264: Fim da propriedade data
        },
// Linha 266: Opções visuais e de estilo do gráfico
        options: {
            responsive: true,
            plugins: {
                legend: { labels: { color: '#ffffff' } }
            },
            scales: {
                x: { ticks: { color: '#ffffff' } },
                y: { ticks: { color: '#ffffff' } }
            }
        }
// Linha 278: Fim das opções do Chart.js
    });
// Linha 280: Fim da função renderChart
}