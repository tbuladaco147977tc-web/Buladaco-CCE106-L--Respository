import {StyleSheet, Text, View} from 'react-native';

export default function StatCard(props){
    return(
        <View style={[styles.card, {backgroundColor: props.bgColor}]}>
            <Text style={styles.title}>{props.title}</Text>
            <Text style={styles.value}>{props.value}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    card: {
        padding: 20,
        borderRadius: 12,
        marginVertical: 10,
        width: '100%',
        borderWidth: 1,
        borderColor: '#F8BBD0',
        shadowColor: '#F8BBD0',
        shadowOffset: {
            width: 1,
            height: 2,
        },
        shadowOpacity: 1,
        shadowRadius: 3.84,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        color: '#ffffff',
        fontWeight: '800',
    },
    value: {
        fontSize: 22,
        color: '#ffffff',
        fontWeight: 'bold',
        marginTop: 5,
    },
    image: {
        width: 20,
        height: 20,
        marginRight: 6,
    },
});
