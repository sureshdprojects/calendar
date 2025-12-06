import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function RashiScreen() {
    const rashis = [
        { name: 'Mesha', icon: 'fire' }, // Using available icons as placeholders
        { name: 'Vrushabha', icon: 'bullseye' },
        { name: 'Mithuna', icon: 'users' },
        { name: 'Karkataka', icon: 'moon-o' },
        { name: 'Simha', icon: 'sun-o' },
        { name: 'Kanya', icon: 'female' },
        { name: 'Tula', icon: 'balance-scale' },
        { name: 'Vrischika', icon: 'bug' },
        { name: 'Dhanu', icon: 'location-arrow' }, // bow-arrow not standard in FA 4.7
        { name: 'Makara', icon: 'image' }, // mountain not standard
        { name: 'Kumbha', icon: 'tint' }, // water
        { name: 'Dhanu', icon: 'location-arrow' }, // Exists in FA5
        { name: 'Makara', icon: 'mountain' }, // Changed from 'image' to 'mountain' (if available, otherwise 'image' is fine)
        { name: 'Kumbha', icon: 'tint' }, // Exists in FA5
        { name: 'Meena', icon: 'fish' }, // Changed from 'ship' to 'fish' (if available, otherwise 'ship' is fine)
    ];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <FontAwesome5 name="bars" size={20} color="#FF9933" />
                <Text style={styles.headerTitle}>Horoscope</Text>
                <FontAwesome5 name="bell" size={20} color="#FF9933" />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
                <View style={{ alignItems: 'center', marginBottom: 20 }}>
                    <Text style={{ color: '#777', fontFamily: 'Poppins_400Regular' }}>Daily Horoscope</Text>
                    <Text style={{ fontWeight: 'bold', fontSize: 16, fontFamily: 'Poppins_600SemiBold' }}>December 06, 2025</Text>
                </View>

                <View style={styles.rashiGrid}>
                    {rashis.map((rashi, index) => (
                        <TouchableOpacity key={index} style={styles.rashiCard}>
                            <View style={styles.rashiIcon}>
                                <FontAwesome5 name={rashi.icon as any} size={24} color="#FF9933" />
                            </View>
                            <Text style={styles.rashiName}>{rashi.name}</Text>
                        </TouchableOpacity>
                    ))}
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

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
    rashiGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: 15,
    },
    rashiCard: {
        backgroundColor: 'white',
        borderRadius: 16,
        padding: 15,
        alignItems: 'center',
        width: '30%', // 3 columns
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 2,
        marginBottom: 15,
    },
    rashiIcon: {
        width: 50,
        height: 50,
        backgroundColor: '#FFF5E5',
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 10,
    },
    rashiName: {
        fontSize: 12,
        fontWeight: '600',
        color: '#333',
        fontFamily: 'Poppins_500Medium',
    },
});
