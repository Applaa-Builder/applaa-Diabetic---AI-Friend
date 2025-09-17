import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// This is a simplified mock component for LineChart
// In a real app, you would use a library like react-native-chart-kit
// But for this demo, we'll create a simple visual representation

type DataPoint = {
  value: number;
  label: string;
};

type ChartProps = {
  data: {
    labels: string[];
    datasets: {
      data: number[];
      color: (opacity: number) => string;
      strokeWidth: number;
    }[];
  };
  width: number;
  height: number;
  chartConfig: {
    backgroundColor: string;
    backgroundGradientFrom: string;
    backgroundGradientTo: string;
    decimalPlaces: number;
    color: (opacity: number) => string;
    labelColor: (opacity: number) => string;
    style: {
      borderRadius: number;
    };
    propsForDots: {
      r: string;
      strokeWidth: string;
      stroke: string;
    };
  };
  bezier?: boolean;
  style?: any;
};

export const LineChart = ({ data, width, height, chartConfig, style }: ChartProps) => {
  const { labels, datasets } = data;
  
  if (!datasets.length || !datasets[0].data.length) {
    return (
      <View style={[styles.container, { width, height }, style]}>
        <Text style={styles.noDataText}>No data available</Text>
      </View>
    );
  }
  
  const maxValue = Math.max(...datasets.flatMap(dataset => dataset.data));
  const minValue = Math.min(...datasets.flatMap(dataset => dataset.data));
  const range = maxValue - minValue;
  
  return (
    <View style={[styles.container, { width, height }, style]}>
      <View style={styles.chartArea}>
        {datasets.map((dataset, datasetIndex) => (
          <View key={datasetIndex} style={styles.datasetContainer}>
            {dataset.data.map((value, index) => {
              if (index === dataset.data.length - 1) return null;
              
              const startHeight = ((value - minValue) / (range || 1)) * (height - 80);
              const endHeight = ((dataset.data[index + 1] - minValue) / (range || 1)) * (height - 80);
              
              return (
                <View 
                  key={index}
                  style={[
                    styles.dataLine,
                    {
                      left: (index * (width - 40)) / (labels.length - 1) + 20,
                      height: Math.abs(endHeight - startHeight),
                      top: height - 60 - Math.max(startHeight, endHeight),
                      width: (width - 40) / (labels.length - 1),
                      backgroundColor: 'transparent',
                      borderTopWidth: dataset.strokeWidth,
                      borderColor: dataset.color(1),
                      transform: [
                        { 
                          rotate: endHeight > startHeight 
                            ? `${Math.atan((endHeight - startHeight) / ((width - 40) / (labels.length - 1)))}rad` 
                            : `${Math.atan((startHeight - endHeight) / ((width - 40) / (labels.length - 1)))}rad` 
                        }
                      ],
                      transformOrigin: endHeight > startHeight ? 'top left' : 'bottom left',
                    }
                  ]}
                />
              );
            })}
            
            {dataset.data.map((value, index) => (
              <View 
                key={`dot-${index}`}
                style={[
                  styles.dataDot,
                  {
                    left: (index * (width - 40)) / (labels.length - 1) + 20 - 4,
                    bottom: ((value - minValue) / (range || 1)) * (height - 80) + 40 - 4,
                    backgroundColor: dataset.color(1),
                  }
                ]}
              />
            ))}
          </View>
        ))}
      </View>
      
      <View style={styles.labelsContainer}>
        {labels.map((label, index) => (
          <Text 
            key={index}
            style={[
              styles.labelText,
              { 
                left: (index * (width - 40)) / (labels.length - 1) + 20 - 20,
                width: 40,
                textAlign: 'center',
              }
            ]}
          >
            {label}
          </Text>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 16,
    position: 'relative',
  },
  chartArea: {
    flex: 1,
    position: 'relative',
  },
  datasetContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  dataLine: {
    position: 'absolute',
    borderTopWidth: 2,
  },
  dataDot: {
    position: 'absolute',
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  labelsContainer: {
    position: 'absolute',
    bottom: 10,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  labelText: {
    fontSize: 10,
    color: '#8e8e93',
    position: 'absolute',
  },
  noDataText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#8e8e93',
  },
});