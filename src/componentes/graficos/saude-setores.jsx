import ReactECharts from 'echarts-for-react'
import { useRef } from 'react'


import MenuExportacao from '../menuExportar'
import InformacaoSaude from '../infoSaude'

import '../../paginas/css/saude-equipamentos.css'

const textoScoreSaude = `O Score de Saúde representa a condição do equipamento com base em seu histórico de manutenções, trocas de peças e atualizações. A pontuação inicial é de 100 pontos, sendo ajustada de acordo com o tipo, a prioridade e o status de cada ação registrada.

Manutenções corretivas com status “Aberto” resultam em descontos de 10, 20 ou 30 pontos, conforme as prioridades baixa, média ou alta, respectivamente. Quando estão em andamento, aplica-se 60% do desconto original. Após a conclusão, mantém-se 20% desse desconto, a fim de refletir o histórico da falha no equipamento.

Trocas de peças com status “Aberto” resultam em descontos de 5, 9 ou 14 pontos, seguindo a mesma ordem de prioridades. Quando estão em andamento, aplica-se 60% do desconto original. Após a conclusão, é concedido um bônus de 5 pontos.

Manutenções preventivas e atualizações com status “Aberto” não alteram a pontuação. Quando estão em andamento, acrescentam 2 e 1 ponto, respectivamente. Após a conclusão, os bônus passam a ser de 6 e 3 pontos, respectivamente.

Registros sem prioridade definida são classificados como de prioridade média, enquanto aqueles com status ausente ou desconhecido são considerados abertos. Manutenções corretivas e trocas de peças com status “Em análise” ou “Aguardando peça” mantêm a aplicação integral do desconto correspondente.

A soma dos bônus é limitada a 15 pontos, e a pontuação final do Score de Saúde permanece dentro do intervalo de 0 a 100 pontos.`



export default function GraficoSaudeSetores({
  dados,
  titulo = 'Saúde média por setor'
}) {

  const graficoRef = useRef(null)

  const options = {

    grid: {
      top: 10,
      bottom: 10,
      left: 220,
      right: 40
    },

    tooltip: {
      show: false
    },

    xAxis: {
      type: 'value',
      min: 0,
      max: 100,
      show: false
    },

    yAxis: {
      type: 'category',
      inverse: true,

      data: dados.map(item => item.nome),

      axisLine: { show: false },
      axisTick: { show: false },

      axisLabel: {
        interval: 0,
        align: 'left',
        margin: 220,
        width: 205,
        overflow: 'truncate',

        color: '#514438',
        fontSize: 12,
        fontWeight: 600,

        formatter: (nome, indice) => {
          return `${nome}\n{quantidade|${dados[indice].quantidade} equipamento(s)}`
        },

        rich: {
          quantidade: {
            fontSize: 10,
            fontWeight: 400,
            color: '#999087',
            lineHeight: 20
          }
        }
      }
    },

    series: [

      // Barras de saúde
      {
        type: 'bar',

        data: dados.map(item => item.saudeMedia),

        barWidth: 16,

        silent: true,

        emphasis: {
          disabled: true
        },

        showBackground: true,

        backgroundStyle: {
          color: '#F0EBE5',
          borderRadius: 5
        },

        itemStyle: {
          color: '#C84E00',
          borderRadius: 5
        }
      },

      // Série transparente para alinhar as pontuações
      {
        type: 'bar',

        data: dados.map(() => 100),

        barWidth: 16,
        barGap: '-100%',

        silent: true,

        emphasis: {
          disabled: true
        },

        itemStyle: {
          color: 'transparent'
        },

        label: {
          show: true,
          position: 'right',
          distance: 10,
          fontSize: 12,
          fontWeight: 700,

          formatter: ({ dataIndex }) => {

            const valor = dados[dataIndex].saudeMedia

            if (valor >= 90) return `{excelente|${valor}}`
            if (valor >= 75) return `{boa|${valor}}`
            if (valor >= 50) return `{atencao|${valor}}`

            return `{critica|${valor}}`
          },

          rich: {
            excelente: {
              color: '#278D52',
              width: 28,
              align: 'right'
            },

            boa: {
              color: '#85A63D',
              width: 28,
              align: 'right'
            },

            atencao: {
              color: '#D69C28',
              width: 28,
              align: 'right'
            },

            critica: {
              color: '#BE4545',
              width: 28,
              align: 'right'
            }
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
            rotulo="Como funciona a saúde média por setor"
            texto={textoScoreSaude}
          />
        </div>

        <MenuExportacao
          graficoRef={graficoRef}
          dados={dados}
          nomeArquivo="saude-media-setores"
        />
      </div>

      <ReactECharts
        ref={graficoRef}
        option={options}
        notMerge={true}
        opts={{ renderer: 'svg' }}
        style={{
          width: '100%',
          height: `${Math.max(250, dados.length * 55)}px`
        }}
      />
    </>
  )
}