import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function FestivalsScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <FontAwesome5 name="bars" size={20} color="#FF9933" />
                <Text style={styles.headerTitle}>Calendar</Text>
                <FontAwesome5 name="bell" size={20} color="#FF9933" />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
                <View style={styles.monthCarousel}>
                    <View style={styles.navArrow}><FontAwesome5 name="chevron-left" size={16} color="black" /></View>
                    <Text style={styles.monthName}>December 2025</Text>
                    <View style={styles.navArrow}><FontAwesome5 name="chevron-right" size={16} color="black" /></View>
                </View>

                <View style={styles.card}>
                    <FestivalItem date="04" month="DEC" name="Gita Jayanti" sub="Mokshada Ekadashi" />
                    <FestivalItem date="10" month="DEC" name="Sankashti Chaturthi" sub="Moonrise: 08:45 PM" />
                    <FestivalItem date="21" month="DEC" name="Vaikunta Ekadashi" sub="Major Festival" />
                    <FestivalItem date="25" month="DEC" name="Christmas" sub="Public Holiday" isLast />
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const FestivalItem = ({ date, month, name, sub, isLast }: any) => (
    <View style={[styles.festivalItem, isLast && { borderBottomWidth: 0 }]}>
        <View style={styles.fDate}>
            <Text style={styles.fDateNum}>{date}</Text>
            <Text style={styles.fDateMonth}>{month}</Text>
        </View>
        <View>
            <Text style={styles.fName}>{name}</Text>
            <Text style={styles.fSub}>{sub}</Text>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F4F6F9',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 20,
        backgroundColor: 'white',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 5,
        zIndex: 10,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: '700',
        color: '#800000',
        fontFamily: 'NotoSansTelugu_700Bold',
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        padding: 20,
    },
    monthCarousel: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    navArrow: {
        padding: 10,
    },
    monthName: {
        fontSize: 18,
        fontWeight: '700',
        color: '#333',
        fontFamily: 'Poppins_600SemiBold',
    },
    card: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 20,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 2,
    },
    festivalItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    fDate: {
        backgroundColor: '#F4F6F9',
        paddingVertical: 8,
        paddingHorizontal: 12,
        borderRadius: 10,
        alignItems: 'center',
        marginRight: 15,
        minWidth: 60,
    },
    fDateNum: {
        fontSize: 16,
        fontWeight: '700',
        color: '#800000',
        fontFamily: 'Poppins_600SemiBold',
    },
    fDateMonth: {
        fontSize: 10,
        color: '#800000',
        fontFamily: 'Poppins_500Medium',
    },
    fName: {
        fontSize: 16,
        fontWeight: '500',
        color: '#333',
        fontFamily: 'Poppins_500Medium',
    },
    fSub: {
        fontSize: 12,
        color: '#777',
        fontFamily: 'Poppins_400Regular',
    },
});
