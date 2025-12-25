import { Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import dayjs from 'dayjs';

export default function ProgressChart({ progress }: any) {
  const last7 = [...Array(7)].map((_, i) =>
    dayjs().subtract(6 - i, 'day').format('YYYY-MM-DD')
  );

  const data = last7.map(date =>
    progress.find((p: any) => p.date === date) ? 1 : 0
  );

  return (
    <LineChart
      data={{
        labels: ['-6','-5','-4','-3','-2','-1','Today'],
        datasets: [{ data }],
      }}
      width={Dimensions.get('window').width}
      height={220}
      chartConfig={{
        backgroundColor: '#fff',
        color: () => '#4CAF50',
      }}
    />
  );
}
