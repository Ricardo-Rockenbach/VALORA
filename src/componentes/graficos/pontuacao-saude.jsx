import ReactECharts from 'echarts-for-react'
import { useRef } from 'react'

import MenuExportacao from '../menuExportar'

import '../../paginas/css/saude-equipamentos.css'

export default function GraficoPontuacaoSaude({
  dados,
  titulo = 'Pontuação de saúde'
}) {

  const graficoRef = useRef(null)

  const pontuacao = dados.pontuacao

  // Cor conforme a pontuação
  const cor =
    pontuacao >= 90 ? '#278D52' :
    pontuacao >= 75 ? '#85A63D' :
    pontuacao >= 50 ? '#D69C28' :
    '#BE4545'

  // Dados para exportação
  const dadosExportacao = [
    {
      pontuacao: dados.pontuacao,
      classificacao: dados.classificacao,
      baseInicial: 100,
      pontosPositivos: dados.pontosPositivos,
      pontosNegativos: dados.pontosNegativos
    }
  ]

  const options = {

    animation: false,

    tooltip: {
      show: false
    },

    series: [
      {
        type: 'gauge',

        startAngle: 90,
        endAngle: -270,

        min: 0,
        max: 100,

        radius: '85%',

        silent: true,

        progress: {
          show: true,
          width: 10,
          itemStyle: {
            color: cor
          }
        },

        axisLine: {
          lineStyle: {
            width: 10,
            color: [[1, '#EAE6E0']]
          }
        },

        pointer: {
          show: false
        },

        axisTick: {
          show: false
        },

        splitLine: {
          show: false
        },

        axisLabel: {
          show: false
        },

        title: {
          show: false
        },

        detail: {
          show: true,
          offsetCenter: [0, 0],

          formatter: (valor) => {
            return `{pontos|${valor}} {total|/ 100}`
          },

          rich: {
            pontos: {
              fontSize: 40,
              fontWeight: 800,
              color: '#514438'
            },

            total: {
              fontSize: 12,
              fontWeight: 400,
              color: '#999087'
            }
          }
        },

        data: [
          {
            value: pontuacao
          }
        ]
      }
    ]
  }

  return (
    <>
      <div className="grafico-cabecalho">

        <h3>{titulo}</h3>

        <MenuExportacao
          graficoRef={graficoRef}
          dados={dadosExportacao}
          nomeArquivo="pontuacao-saude"
        />

      </div>

      <ReactECharts
        ref={graficoRef}
        option={options}
        opts={{ renderer: 'svg' }}
        style={{
          width: '100%',
          height: '180px'
        }}
      />
    </>
  )
}