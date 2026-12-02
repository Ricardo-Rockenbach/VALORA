import * as XLSX from 'xlsx'

// Função auxiliar para realizar downloads.
function baixarArquivo(url, nomeArquivo) {
  const link = document.createElement('a')
  link.href = url
  link.download = nomeArquivo
  document.body.appendChild(link)
  link.click()
  link.remove()
}

// Exportação de dados em CSV.
export function exportarCSV(dados, nomeArquivo) {
  if (!dados || !dados.length) return

  const colunas = Object.keys(dados[0])
  const escapar = (valor) => `"${String(valor ?? '').replace(/"/g, '""')}"`
  const cabecalho = colunas.map(escapar).join(';')
  const linhas = dados.map((item) => colunas.map((coluna) => escapar(item[coluna])).join(';'))
  const conteudo = [cabecalho, ...linhas].join('\r\n')
  const arquivo = new Blob(['\uFEFF', conteudo], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(arquivo)

  baixarArquivo(url, `${nomeArquivo}.csv`)
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}

// Exportação do gráfico em SVG.
export function exportarSVG(grafico, nomeArquivo) {
  if (!grafico) return

  const url = grafico.getDataURL({
    type: 'svg',
    backgroundColor: '#ffffff',
  })

  baixarArquivo(url, `${nomeArquivo}.svg`)
}

// Exportação de dados em Excel.
export function exportarExcel(dados, nomeArquivo) {
  if (!dados || !dados.length) return

  const planilha = XLSX.utils.json_to_sheet(dados)
  const pastaTrabalho = XLSX.utils.book_new()
  XLSX.utils.book_append_sheet(pastaTrabalho, planilha, 'Dados')
  XLSX.writeFile(pastaTrabalho, `${nomeArquivo}.xlsx`)
}

// Gera um único arquivo com tabelas separadas para importação em ferramentas de BI.
// Os nomes das colunas são mantidos simples para facilitar o reconhecimento dos campos.
export function exportarParaBI(dados, nomeArquivo = 'VALORA_Exportacao_BI') {
  const configuracaoPlanilhas = [
    {
      nome: 'Equipamentos',
      colunas: [
        'id', 'patrimonio', 'nome', 'tipo', 'marca', 'modelo', 'numero_serie',
        'setor_id', 'setor_nome', 'localizacao_id', 'fornecedor_id', 'status',
        'pontuacao_saude', 'classificacao_saude', 'total_manutencoes',
      ],
      registros: dados.equipamentos || [],
    },
    {
      nome: 'Manutencoes',
      colunas: [
        'id', 'equipamento_id', 'patrimonio', 'equipamento_nome', 'setor_id',
        'setor_nome', 'tipo_manutencao', 'prioridade', 'status', 'data',
        'descricao_problema', 'solicitante', 'observacao',
      ],
      registros: dados.manutencoes || [],
    },
    {
      nome: 'Setores',
      colunas: [
        'id', 'nome', 'descricao', 'status', 'quantidade_equipamentos', 'saude_media',
      ],
      registros: dados.setores || [],
    },
    {
      nome: 'Indicadores',
      colunas: ['indicador', 'valor', 'unidade'],
      registros: dados.indicadores || [],
    },
    {
      nome: 'Filtros',
      colunas: ['filtro', 'valor'],
      registros: dados.filtros || [],
    },
  ]

  const pastaTrabalho = XLSX.utils.book_new()

  configuracaoPlanilhas.forEach(({ nome, colunas, registros }) => {
    const linhas = [
      colunas,
      ...registros.map((registro) => colunas.map((coluna) => registro[coluna] ?? null)),
    ]
    const planilha = XLSX.utils.aoa_to_sheet(linhas)
    const ultimaColuna = XLSX.utils.encode_col(colunas.length - 1)
    planilha['!autofilter'] = {
      ref: `A1:${ultimaColuna}${Math.max(1, registros.length + 1)}`,
    }
    planilha['!cols'] = colunas.map((coluna) => ({ wch: Math.min(Math.max(coluna.length + 2, 14), 30) }))
    XLSX.utils.book_append_sheet(pastaTrabalho, planilha, nome)
  })

  XLSX.writeFile(pastaTrabalho, `${nomeArquivo}.xlsx`, { compression: true })
}
