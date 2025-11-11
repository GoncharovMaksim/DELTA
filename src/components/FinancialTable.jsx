import React, { useState } from 'react'
import HighchartsReact from 'highcharts-react-official'
import Highcharts from 'highcharts'
import './FinancialTable.css'

const FinancialTable = () => {
  const [selectedRow, setSelectedRow] = useState(null)

  // Данные показателей
  const indicators = [
    {
      id: 'revenue',
      name: 'Выручка, руб',
      currentDay: 500521,
      yesterday: 480521,
      thisDayOfWeek: 4805121,
      changePercent: 4,
      chartData: [450000, 460000, 470000, 475000, 480000, 480521, 500521]
    },
    {
      id: 'cash',
      name: 'Наличные',
      currentDay: 300000,
      yesterday: 300000,
      thisDayOfWeek: 300000,
      changePercent: 0,
      chartData: [300000, 300000, 300000, 300000, 300000, 300000, 300000]
    },
    {
      id: 'card',
      name: 'Безналичный расчет',
      currentDay: 100000,
      yesterday: 100000,
      thisDayOfWeek: 100000,
      changePercent: 0,
      chartData: [100000, 100000, 100000, 100000, 100000, 100000, 100000]
    },
    {
      id: 'credit',
      name: 'Кредитные карты',
      currentDay: 100521,
      yesterday: 100521,
      thisDayOfWeek: 100521,
      changePercent: 0,
      chartData: [100521, 100521, 100521, 100521, 100521, 100521, 100521]
    },
    {
      id: 'avgCheck',
      name: 'Средний чек, руб',
      currentDay: 1300,
      yesterday: 900,
      thisDayOfWeek: 900,
      changePercent: 44,
      chartData: [900, 950, 1000, 1100, 1200, 1250, 1300]
    },
    {
      id: 'avgGuest',
      name: 'Средний гость, руб',
      currentDay: 1200,
      yesterday: 800,
      thisDayOfWeek: 800,
      changePercent: 50,
      chartData: [800, 850, 900, 1000, 1100, 1150, 1200]
    },
    {
      id: 'removalsAfter',
      name: 'Удаления из чека (после оплаты), руб',
      currentDay: 1000,
      yesterday: 1100,
      thisDayOfWeek: 900,
      changePercent: -9,
      chartData: [900, 950, 1000, 1050, 1100, 1100, 1000]
    },
    {
      id: 'removalsBefore',
      name: 'Удаления из чека (до оплаты), руб',
      currentDay: 1300,
      yesterday: 1300,
      thisDayOfWeek: 900,
      changePercent: 0,
      chartData: [900, 1000, 1100, 1200, 1300, 1300, 1300]
    },
    {
      id: 'checksCount',
      name: 'Количество чеков',
      currentDay: 34,
      yesterday: 36,
      thisDayOfWeek: 34,
      changePercent: -6,
      chartData: [34, 35, 36, 36, 36, 36, 34]
    },
    {
      id: 'guestsCount',
      name: 'Количество гостей',
      currentDay: 34,
      yesterday: 36,
      thisDayOfWeek: 32,
      changePercent: -6,
      chartData: [32, 33, 34, 35, 36, 36, 34]
    }
  ]

  const formatNumber = (num) => {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  }

  const getChangeColor = (percent) => {
    if (percent > 0) return '#28a745'
    if (percent < 0) return '#dc3545'
    return '#6c757d'
  }

  const handleRowClick = (indicator) => {
    if (selectedRow === indicator.id) {
      setSelectedRow(null)
    } else {
      setSelectedRow(indicator.id)
    }
  }

  const getChartOptions = (indicator) => {
    return {
      chart: {
        type: 'line',
        height: 200,
        backgroundColor: 'transparent'
      },
      title: {
        text: indicator.name,
        style: {
          fontSize: '14px',
          fontWeight: '600'
        }
      },
      xAxis: {
        categories: ['День 1', 'День 2', 'День 3', 'День 4', 'День 5', 'Вчера', 'Сегодня'],
        labels: {
          style: {
            fontSize: '11px'
          }
        }
      },
      yAxis: {
        title: {
          text: null
        },
        labels: {
          style: {
            fontSize: '11px'
          }
        }
      },
      series: [{
        name: indicator.name,
        data: indicator.chartData,
        color: '#28a745',
        lineWidth: 2,
        marker: {
          radius: 3
        }
      }],
      legend: {
        enabled: false
      },
      credits: {
        enabled: false
      },
      tooltip: {
        formatter: function() {
          return `<b>${this.series.name}</b><br/>${this.x}: ${formatNumber(this.y)}`
        }
      },
      plotOptions: {
        line: {
          animation: false
        }
      }
    }
  }

  return (
    <div className="financial-table-container">
      <table className="financial-table">
        <thead>
          <tr>
            <th className="col-indicator">Показатель</th>
            <th className="col-value">Текущий день</th>
            <th className="col-value">Вчера</th>
            <th className="col-value">Этот день недели</th>
          </tr>
        </thead>
        <tbody>
          {indicators.map((indicator) => (
            <React.Fragment key={indicator.id}>
              <tr
                className={`table-row ${selectedRow === indicator.id ? 'selected' : ''}`}
                onClick={() => handleRowClick(indicator)}
                style={{ cursor: 'pointer' }}
              >
                <td className="col-indicator">{indicator.name}</td>
                <td className="col-value">{formatNumber(indicator.currentDay)}</td>
                <td className="col-value">
                  {formatNumber(indicator.yesterday)}
                  <span
                    className="change-percent"
                    style={{ color: getChangeColor(indicator.changePercent) }}
                  >
                    {' '}
                    {indicator.changePercent > 0 ? '+' : ''}
                    {indicator.changePercent}%
                  </span>
                </td>
                <td className="col-value">{formatNumber(indicator.thisDayOfWeek)}</td>
              </tr>
              {selectedRow === indicator.id && (
                <tr className="chart-row">
                  <td colSpan="4" className="chart-cell">
                    <div className="chart-container">
                      <HighchartsReact
                        highcharts={Highcharts}
                        options={getChartOptions(indicator)}
                      />
                    </div>
                  </td>
                </tr>
              )}
            </React.Fragment>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default FinancialTable

