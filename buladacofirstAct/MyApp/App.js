import { StyleSheet, Text, View, Image } from 'react-native';
import StatCard from './components/StatCard';

export default function App() {
  return (
    <View style={styles.container}>
      <Text style ={styles.header}>My Custom Dashboard</Text>
      <StatCard
      title = "Total Users "
      image = {require('./assets/icons/user.png')}
      value = "653"
      bgColor = "#edb2d8"
      />
      <StatCard
      title = "Revenue "
      image = {require('./assets/icons/money.png')}
      value = "$999"
      bgColor = "#de54ad"
      />
      <StatCard
      title = "Pending Issues "
      image = {require('./assets/icons/problem-solving.png')}
      value = "326"
      bgColor = "#e60595"
      />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
  },
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#fadcef',
    textAlign: 'center',
  }
});
