import React from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

export default function BhaktiScreen() {
    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <FontAwesome5 name="bars" size={20} color="#FF9933" />
                <Text style={styles.headerTitle}>Stotrams</Text>
                <FontAwesome5 name="bell" size={20} color="#FF9933" />
            </View>

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>

                <StotramCard title="Vishnu Sahasranamam" duration="28:00" artist="M.S. Subbulakshmi" liked={true} />
                <StotramCard title="Hanuman Chalisa" duration="09:30" artist="Traditional" liked={false} />
                <StotramCard title="Lalitha Sahasranamam" duration="35:00" artist="Devotional" liked={false} />
                <StotramCard title="Aditya Hrudayam" duration="12:15" artist="Surya Dev" liked={false} />

                <View style={{ height: 100 }} />
            </ScrollView>
        </SafeAreaView>
    );
}

const StotramCard = ({ title, duration, artist, liked }: any) => (
    <View style={styles.stotramCard}>
        <View style={styles.playBtn}>
            <FontAwesome5 name="play" size={16} color="white" style={{ marginLeft: 3 }} />
        </View>
        <View style={styles.stotramInfo}>
            <Text style={styles.sTitle}>{title}</Text>
            <Text style={styles.sSub}>Duration: {duration} • {artist}</Text>
        </View>
        <FontAwesome5 name={liked ? "heart" : "heart"} solid={liked} size={20} color={liked ? "#FF9933" : "#777"} style={{ marginLeft: 'auto' }} />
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
    stotramCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'white',
        padding: 15,
        borderRadius: 16,
        marginBottom: 15,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 15,
        elevation: 2,
    },
    playBtn: {
        width: 45,
        height: 45,
        backgroundColor: '#FF9933',
        borderRadius: 22.5,
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 15,
        shadowColor: '#FF9933',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 10,
        elevation: 5,
    },
    stotramInfo: {
        flex: 1,
    },
    sTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: '#800000',
        marginBottom: 2,
        fontFamily: 'Poppins_600SemiBold',
    },
    sSub: {
        fontSize: 12,
        color: '#777',
        fontFamily: 'Poppins_400Regular',
    },
});
