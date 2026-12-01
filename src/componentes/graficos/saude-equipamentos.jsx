import ReactECharts from 'echarts-for-react'
import { useRef } from 'react'

import MenuExportacao from '../menuExportar'

import '../../paginas/css/saude-equipamentos.css'

import InformacaoSaude from '../../componentes/infoSaude'

const textoScoreSaude = `O Score de Saúde representa a condição do equipamento com base em seu histórico de manutenções, trocas de peças e atualizações. A pontuação inicial é de 100 pontos, sendo ajustada de acordo com o tipo, a prioridade e o status de cada ação registrada.

Manutenções corretivas com status “Aberto” resultam em descontos de 10, 20 ou 30 pontos, conforme as prioridades baixa, média ou alta, respectivamente. Quando estão em andamento, aplica-se 60% do desconto original. Após a conclusão, mantém-se 20% desse desconto, a fim de refletir o histórico da falha no equipamento.

Trocas de peças com status “Aberto” resultam em descontos de 5, 9 ou 14 pontos, seguindo a mesma ordem de prioridades. Quando estão em andamento, aplica-se 60% do desconto original. Após a conclusão, é concedido um bônus de 5 pontos.

Manutenções preventivas e atualizações com status “Aberto” não alteram a pontuação. Quando estão em andamento, acrescentam 2 e 1 ponto, respectivamente. Após a conclusão, os bônus passam a ser de 6 e 3 pontos, respectivamente.

Registros sem prioridade definida são classificados como de prioridade média, enquanto aqueles com status ausente ou desconhecido são considerados abertos. Manutenções corretivas e trocas de peças com status “Em análise” ou “Aguardando peça” mantêm a aplicação integral do desconto correspondente.

A soma dos bônus é limitada a 15 pontos, e a pontuação final do Score de Saúde permanece dentro do intervalo de 0 a 100 pontos.`

const cores = {
  excelente: '#278D52',
  boa: '#85A63D',
  atencao: '#D69C28',
  critica: '#BE4545'
}

export default function GraficoSaude({
  dados,
  titulo = 'Distribuição da saúde'
}) {

  const graficoRef = useRef(null)

  const dadosExportacao = dados.map(item => ({
  classificacao: item.nome,
  quantidade: item.quantidade,
  percentual: item.percentual
  }))

  const options = {
    animationDuration: 600,


    grid: {
      top: 0,
      bottom: 0,
      left: 0,
      right: 0
    },

    xAxis: {
      type: 'value',
      min: 0,
      max: 100,
      show: false
    },

    yAxis: {
      type: 'category',
      data: dados.map(faixa => faixa.nome),
      inverse: true,
      show: false
    },

    series: [
      {
        type: 'custom',

        data: dados.map((faixa, indice) => [
          indice,
          faixa.percentual,
          faixa.quantidade
        ]),

        encode: {
          x: 1,
          y: 0
        },

        renderItem: (params, api) => {

          const indice = api.value(0)
          const percentual = api.value(1)
          const quantidade = api.value(2)

          const faixa = dados[indice]
          const cor = cores[faixa.classe]

          const largura = params.coordSys.width
          const y = api.coord([0, indice])[1]

          return {
            type: 'group',

            children: [

              // Círculo colorido
              {
                type: 'circle',
                shape: {
                  cx: 5,
                  cy: y - 12,
                  r: 4.5
                },
                style: {
                  fill: cor
                }
              },

              // Nome da classificação
              {
                type: 'text',
                style: {
                  x: 18,
                  y: y - 12,
                  text: faixa.nome,
                  fill: '#514438',
                  fontSize: 13,
                  fontWeight: 600,
                  verticalAlign: 'middle'
                }
              },

              // Quantidade de equipamentos
              {
                type: 'text',
                style: {
                  x: largura - 48,
                  y: y - 12,
                  text: String(quantidade),
                  fill: '#514438',
                  fontSize: 13,
                  fontWeight: 700,
                  align: 'right',
                  verticalAlign: 'middle'
                }
              },

              // Porcentagem
              {
                type: 'text',
                style: {
                  x: largura,
                  y: y - 12,
                  text: `${percentual}%`,
                  fill: '#999087',
                  fontSize: 12,
                  align: 'right',
                  verticalAlign: 'middle'
                }
              },

              // Fundo da barra
              {
                type: 'rect',
                shape: {
                  x: 0,
                  y: y + 4,
                  width: largura,
                  height: 8,
                  r: 4
                },
                style: {
                  fill: '#EDE9E5'
                }
              },

              // Preenchimento da barra
              {
                type: 'rect',
                ignore: percentual === 0,
                shape: {
                  x: 0,
                  y: y + 4,
                  width: largura * percentual / 100,
                  height: 8,
                  r: 4
                },
                style: {
                  fill: cor
                }
              },

              
            ]
          }
        }
      }
    ]
  }

  return (
    <>
      <div className="grafico-cabecalho">

        <div className="grafico-titulo-com-info">
          <h3>{titulo}</h3>
          
          <InformacaoSaude
            rotulo="Como funciona o Score de Saúde"
            texto={textoScoreSaude}
          />
        </div>

      <MenuExportacao
        graficoRef={graficoRef}
        dados={dadosExportacao}
        nomeArquivo="distribuicao-saude"
      />
      </div>

      <ReactECharts
        ref={graficoRef}
        option={options}
        opts={{ renderer: 'svg' }}
        style={{
          width: '100%',
          height: '188px'
        }}
      />

      <div className="home-legenda-score">

        <span className="home-legenda-titulo">
          Classificação da saúde
        </span>

        <div className="home-legenda-faixas">

          {[
            { nome: 'Excelente', faixa: '90–100' },
            { nome: 'Boa', faixa: '75–89' },
            { nome: 'Atenção', faixa: '50–74' },
            { nome: 'Crítica', faixa: '0–49' }
          ].map((item) => (
            <div className="home-legenda-item" key={item.nome}>
              <span>{item.nome}</span>
              <span>{item.faixa}</span>
            </div>
          ))}

        </div>

      </div>
    </>
  )
}