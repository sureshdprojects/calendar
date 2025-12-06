import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import panchangData from '@/assets/panchang.json';

// Helper to format Date to DD-MM-YYYY
const formatDate = (date: Date) => {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};

export default function TodayScreen() {
  const [currentDate, setCurrentDate] = useState(new Date(2025, 11, 6)); // Default to Dec 6 2025
  const [dayData, setDayData] = useState<any>(null);

  useEffect(() => {
    const dateStr = formatDate(currentDate);
    const data = panchangData.find((d: any) => d.date === dateStr);
    setDayData(data);
  }, [currentDate]);

  const changeDate = (days: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + days);
    setCurrentDate(newDate);
  };

  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <FontAwesome5 name="bars" size={20} color="#FF9933" />
        <Text style={styles.headerTitle}>Subhakruth</Text>
        <FontAwesome5 name="bell" size={20} color="#FF9933" />
      </View>

      <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
        {/* Date Selector */}
        <View style={styles.dateSelector}>
          <TouchableOpacity onPress={() => changeDate(-1)} style={styles.navArrow}>
            <FontAwesome5 name="chevron-left" size={16} color="white" />
          </TouchableOpacity>
          <View style={styles.dateDisplay}>
            <Text style={styles.bigDay}>{currentDate.getDate().toString().padStart(2, '0')}</Text>
            <Text style={styles.monthYear}>{monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}</Text>
          </View>
          <TouchableOpacity onPress={() => changeDate(1)} style={styles.navArrow}>
            <FontAwesome5 name="chevron-right" size={16} color="white" />
          </TouchableOpacity>
        </View>

        {dayData ? (
          <>
            {/* Daily Panchangam Card */}
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <FontAwesome5 name="om" size={18} color="#FF9933" />
                <Text style={styles.cardTitle}> Daily Panchangam</Text>
              </View>

              <InfoRow label="Tithi" value={dayData.thithiTxt} />
              <InfoRow label="Nakshatram" value={dayData.starTxt} />
              <InfoRow label="Yogam" value={dayData.yogamTxt} />
              <InfoRow label="Karanam" value={dayData.karnamTxt} />
            </View>

            {/* Grid */}
            <View style={styles.panchangGrid}>
              <MiniCard icon="sun" title="Sunrise" value={dayData.sunrise} />
              <MiniCard icon="moon" title="Sunset" value={dayData.sunset} />
              <MiniCard icon="exclamation-triangle" title="Rahu Kalam" value={dayData.rahuTime} />
              <MiniCard icon="clock" title="Yamagandam" value={dayData.yamaTime} />
            </View>

            {/* Good Timings */}
            <View style={[styles.card, { marginTop: 15 }]}>
              <View style={styles.cardHeader}>
                <FontAwesome5 name="thumbs-up" size={18} color="#FF9933" />
                <Text style={styles.cardTitle}> Good Timings</Text>
              </View>
              <InfoRow label="Good Times" value={dayData.goodTimes} valueStyle={{ color: 'green' }} />
              <InfoRow label="Abhijit Muhurtham" value={dayData.amirthaKalalam} />
            </View>

            {/* Bad Timings / Other Info */}
            <View style={[styles.card, { marginTop: 15 }]}>
              <View style={styles.cardHeader}>
                <FontAwesome5 name="info-circle" size={18} color="#FF9933" />
                <Text style={styles.cardTitle}> Other Details</Text>
              </View>
              <InfoRow label="Durmuhurtham" value={dayData.durmuhurtham} />
              <InfoRow label="Varjam" value={dayData.varjam} />
              <InfoRow label="Festival" value={dayData.festivalName} valueStyle={{ color: '#800000', fontWeight: 'bold' }} />
            </View>
          </>
        ) : (
          <View style={styles.noDataContainer}>
            <Text style={styles.noDataText}>No data available for this date.</Text>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const InfoRow = ({ label, value, valueStyle }: any) => (
  <View style={styles.row}>
    <Text style={styles.label}>{label}</Text>
    <Text style={[styles.value, valueStyle]}>{value}</Text>
  </View>
);

const MiniCard = ({ icon, title, value }: any) => (
  <View style={styles.miniCard}>
    <FontAwesome5 name={icon} size={20} color="#FF9933" style={{ marginBottom: 5 }} />
    <Text style={styles.infoTitle}>{title}</Text>
    <Text style={styles.infoVal}>{value}</Text>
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
  dateSelector: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FF9933',
    padding: 15,
    borderRadius: 16,
    marginBottom: 20,
    shadowColor: '#FF9933',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 5,
  },
  navArrow: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: 35,
    height: 35,
    borderRadius: 17.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dateDisplay: {
    alignItems: 'center',
  },
  bigDay: {
    fontSize: 32,
    fontWeight: '700',
    color: 'white',
    lineHeight: 36,
    fontFamily: 'Poppins_600SemiBold',
  },
  monthYear: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.9)',
    fontFamily: 'Poppins_400Regular',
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
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 16,
    color: '#800000',
    fontWeight: '600',
    marginLeft: 5,
    fontFamily: 'Poppins_600SemiBold',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  label: {
    color: '#777',
    fontSize: 14,
    fontFamily: 'Poppins_400Regular',
    flex: 1,
  },
  value: {
    color: '#333',
    fontWeight: '500',
    fontSize: 14,
    fontFamily: 'NotoSansTelugu_500Medium',
    flex: 1.5,
    textAlign: 'right',
  },
  panchangGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 15,
  },
  miniCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 16,
    alignItems: 'center',
    width: '47%', // Approx half with gap
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 2,
    marginBottom: 15,
  },
  infoTitle: {
    fontSize: 12,
    color: '#777',
    marginTop: 5,
    fontFamily: 'Poppins_400Regular',
  },
  infoVal: {
    fontWeight: '600',
    color: '#800000',
    marginTop: 4,
    fontSize: 14,
    fontFamily: 'Poppins_500Medium',
  },
  noDataContainer: {
    padding: 20,
    alignItems: 'center',
  },
  noDataText: {
    color: '#777',
    fontSize: 16,
    fontFamily: 'Poppins_400Regular',
  },
});
