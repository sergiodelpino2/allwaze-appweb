"use client"
import {React, useEffect, useState} from 'react'
import ReactECharts from 'echarts-for-react';
import * as echarts from 'echarts';
import './AnalogicGraph.scss';

export default function AnalogicGraph({points, data1, data2, units, title}) {

    const textColor = "#222933"
    const backColor = "#222933"
    const data1_colors = data2.length != 0 ? ["#80a347ff", "#d7d3af"]:["#ff8777", "#fff4e3"]
    const data2_colors = ["#1a4488", "#A9C4EF"]
    const fontSize = 12

    const data1_backgroundGradient = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: data1_colors[0] },
      { offset: 1, color: data1_colors[1] }
    ])

    const data2_backgroundGradient = new echarts.graphic.LinearGradient(0, 0, 0, 1, [
      { offset: 0, color: data2_colors[0] },
      { offset: 1, color: data2_colors[1] }
    ])

    const option = {
      title: {
          left: 'center',
          padding: [
              17,  // up
              0, // right
              0,  // down
              0, // left
          ],
          text: title,
          textStyle: {
            fontWeight: 600,
            fontFamily: 'poppins',
            color: textColor,
            fontSize: 1.6*fontSize,
          },
      },
      tooltip: {
        trigger: 'axis',
        axisPointer: {
          type: 'cross',
          label: {
            backgroundColor: '#6a7985'
          }
        }
      },
      toolbox: {
        feature: {
          dataZoom: {
            yAxisIndex: 'none'
          },
          // dataView: { readOnly: false },
          restore: {},
          saveAsImage: {
            title:'Save'
          }
        }
      },
      grid: {
        left: '2%',
        top: '20%',
        width: "96%",
        height: "80%",
        containLabel: true,
      },
      xAxis: [
        {
          name: "Puntos",
          show: false,
          nameTextStyle: {
            fontWeight: 600,
            fontFamily: 'poppins',
            color: textColor,
            fontSize: fontSize,
          },
          type: "category",
          boundaryGap: false,
          axisLine: {
            axisLine: { onZero: true },
            lineStyle: {
              color: backColor,
              width: 3,
              opacity: 1,
            }
          },
          splitLine: {
              show:true,
              lineStyle:{
                width: 0.2,
                color: textColor
              }
          },
          axisLabel: {
              show:true,
              fontWeight: 600,
              fontFamily: 'poppins',
              color: textColor,
              fontSize: fontSize,
          },
          data: points
        }
      ],
      yAxis: [
        {
          name: units,
          position: "left",
          nameTextStyle: {
              fontWeight: 600,
              fontFamily: 'poppins',
              color: textColor,
              fontSize: fontSize,
              align: "left",
          },
          type: 'value',
          min: 0,
          scale: true,
          alignTicks: true,
          axisLabel: {
            formatter: '{value}',
            show:true,
            fontWeight: 600,
            fontFamily: 'poppins',
            color: textColor,
            fontSize: fontSize,
          },
          splitLine: {
            show:true,
            lineStyle:{
              width: 0.2,
              color: textColor
            },
          },
        },
      ],
      series: [
        {
          name: data2.length!== 0 ? "Elevación del terreno (MSL)":"Densidad de población (pers/km2)",
          type: 'line',
          stack: 'Total',
          symbol: 'circle',
          symbolSize: 15,
          smooth: false,
          step: true,
          lineStyle: {
            width: 4
          },
          itemStyle: {
            color: data1_colors[0],
          },
          showSymbol: false,
          areaStyle: {
            opacity: 0.5,
            color: data1_backgroundGradient
          },
          emphasis: {
            focus: 'series'
          },
          data: data1
        },
        {
          name: "Elevación de los obstáculos (AGL)",
          type: 'line',
          stack: 'Total',
          symbol: 'circle',
          symbolSize: 15,
          smooth: false,
          step: true,
          lineStyle: {
            width: 4
          },
          itemStyle: {
            color: data2_colors[0],
          },
          showSymbol: false,
          areaStyle: {
            opacity: 0.5,
            color: data2_backgroundGradient
          },
          emphasis: {
            focus: 'series'
          },
          data: data2
        },
      ]
    };

    // const option = {
    //     grid: {
    //       left: '4%',
    //       top: '10%',
    //       width: "92%",
    //       height: "80%",
    //       containLabel: true,
    //     },
    //     title: {
    //         left: 'center',
    //         text: "INFORME DE LA RUTA",
    //     },
    //     tooltip: {
    //       trigger: 'axis',
    //       axisPointer: {
    //         type: 'cross',
    //         label: {
    //           backgroundColor: '#6a7985'
    //         }
    //       }
    //     },
    //     xAxis: [
    //       {
    //         name: "Coordenadas",
    //         type: "category",
    //         boundaryGap: false,
    //         axisLine: {
    //           axisLine: { onZero: true },
    //           lineStyle: {
    //             color: backColor,
    //             width: 3,
    //             opacity: 1,
    //           }
    //         },
    //         splitLine: {
    //             show:true,
    //             lineStyle:{
    //               width: 0.2,
    //               color: textColor
    //         },
    //         },
    //         axisLabel: {
    //             show:true,
    //             fontWeight: 600,
    //             fontFamily: 'poppins',
    //             color: textColor,
    //             fontSize: fontSize,
    //         },
    //         data1: points
    //       }
    //     ],
    //     yAxis: [
    //       {
    //         name: name,
    //         nameTextStyle: {
    //             fontWeight: 600,
    //             fontFamily: 'poppins',
    //             color: textColor,
    //             fontSize: fontSize,
    //         },
    //         type: 'value',
    //         min: 0,
    //         max: 40,
    //         scale: false,
    //         alignTicks: true,
    //         axisLabel: {
    //           formatter: '{value}',
    //           show:true,
    //           fontWeight: 400,
    //           fontFamily: 'poppins',
    //           color: textColor,
    //           fontSize: fontSize,
    //         },
    //         splitLine: {
    //           show:true,
    //           lineStyle:{
    //             width: 0.2,
    //             color: textColor
    //           },
    //         },
    //       },
    //     ],
    //     series: [
    //       {
    //         name: "Elevación del terreno",
    //         type: 'line',
    //         stack: 'Total',
    //         symbol: 'circle',
    //         symbolSize: 15,
    //         smooth: true,
    //         lineStyle: {
    //           width: 4
    //         },
    //         itemStyle: {
    //           color: data1_colors[0],
    //         },
    //         showSymbol: true,
    //         areaStyle: {
    //           opacity: 0.5,
    //           color: data1_backgroundGradient
    //         },
    //         emphasis: {
    //           focus: 'series'
    //         },
    //         data1: data1
    //       },
    //       {
    //         name: "elevación de los obstáculos",
    //         type: 'line',
    //         stack: 'Total',
    //         symbol: 'circle',
    //         symbolSize: 15,
    //         smooth: true,
    //         lineStyle: {
    //           width: 4
    //         },
    //         itemStyle: {
    //           color: data2_colors[0],
    //         },
    //         showSymbol: true,
    //         areaStyle: {
    //           opacity: 0.5,
    //           color: data2_backgroundGradient
    //         },
    //         emphasis: {
    //           focus: 'series'
    //         },
    //         data1: data2
    //       },
    //     ]
    // };

  return (
    <div className="AnalogicGraph__container" style={{height: "100%", width:"100%"}}>
        <ReactECharts option={option} style={{height: "100%", width:"100%"}} className="AnalogInfoGraph__echart"/>
    </div>
  )
}