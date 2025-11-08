import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    Image, 
    LayoutAnimation, 
    FlatList,
    Platform, 
    UIManager,
} from 'react-native';
import React, { useState, useCallback } from 'react';
import fonts from '../constant/fonts/fonts';
import colors from '../constant/colors';
import { facilitiesData } from '../constant/Arr';
import { useNavigation } from '@react-navigation/native';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
    UIManager.setLayoutAnimationEnabledExperimental(true);
}

const Policyonpolicy = () => {
    const [expandedId, setExpandedId] = useState(null);
    const navigation = useNavigation();

    const toggleExpand = (id) => {
        LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
        setExpandedId(expandedId === id ? null : id);
    };

    const renderItem = useCallback(({ item }) => {
        const isExpanded = expandedId === item.id;
        return (
            <View style={styles.facilityContainer}> 
                <TouchableOpacity onPress={() => toggleExpand(item.id)} >
                    <View style={styles.row}> 
                        <Text style={styles.facilitiesSub}>{item.title}</Text>
                        <Image
                            source={require('../assets/images/leftarrow.png')}
                            style={[
                                styles.arrow,
                                isExpanded && { transform: [{ rotate: '90deg' }] }, 
                            ]}
                        />
                    </View>
                </TouchableOpacity>

                {isExpanded && (
                    <View style={styles.subOptions}>
                        {(item.options || []).map((option) => (
                            <View key={option.id ? option.id.toString() : option.name} style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Text style={styles.optionText}>{option.name}</Text>
                            </View>
                        ))}
                    </View>
                )}
            </View>
        );
    }, [expandedId]);

  
    return (
      <>
      <View style={{borderWidth:0.3,borderColor:'#e2e2e2ff',marginTop:10,marginHorizontal:15}}></View>
        <View style={styles.mainContainer}> 
            <FlatList
                data={facilitiesData}
                keyExtractor={(item) => (item.id ? item.id.toString() : item.title)}
                renderItem={renderItem}
                extraData={expandedId}
                contentContainerStyle={styles.flatListContent} 
                showsVerticalScrollIndicator={false}
            />


            <View style={styles.bottomBar}>
                <View>
                    <Text style={styles.priceSAR}>
                        2500 SAR/<Text style={styles.nightText}> Night</Text>
                    </Text>
                    <Text style={styles.totalPrice}>
                        Total of 8 Nights 38,272 SAR
                    </Text>
                </View>
                <TouchableOpacity style={styles.bookNowButton} onPress={() => navigation.navigate('BookNow')}>
                    <Text style={styles.bookNowText}>Book now</Text>
                </TouchableOpacity>
            </View>
        </View>
        </>
    );
};

export default Policyonpolicy;

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1, 
        backgroundColor: '#fff', 
    },
    flatListContent: {
        paddingHorizontal: 20, 
        paddingBottom: 150, 
    },
  
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between', 
        paddingVertical: 18, 
        borderBottomWidth: 1, 
        borderColor: '#e2e2e2ff',
        width: '100%',
    },
    facilitiesSub: {
        fontSize: 16,
     
        fontFamily: 'Poppins-SemiBold', 
        color: '#000',
        
    },
    arrow: {
        width: 10,
        height: 18,
   
    },
    subOptions: {
        marginLeft: 15, 
        marginTop: 6,
        marginBottom: 10, 
    },
    optionText: {
        fontSize: 14,
        color: '#444', // Dark grey color
        fontFamily: 'Poppins-Regular',
        marginVertical: 4,
        left: 5,
    },
    
    bottomBar: {
        position: 'absolute',
        bottom: 72,
        left: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: '#fff', // White background
        borderTopWidth: 1,
        borderColor: '#e2e2e2ff', // Light gray top border
    },
    priceSAR: {
        fontSize: 18, // Slightly larger font size
        fontFamily: 'Poppins-SemiBold',
        color: colors.primary,
    },
    nightText: {
        fontSize: 18, // Smaller font size for 'Night'
        fontFamily: fonts.semiBold,
        color: '#757272ff',
    },
    totalPrice: {
        fontSize: 14,
        fontFamily: fonts.regular,
        color: '#888', 
        marginTop: 2,
    },
    bookNowButton: {
        backgroundColor: '#FF5A5F', 
        paddingVertical: 12,
        paddingHorizontal: 25,
        borderRadius: 30,
        justifyContent: 'center',
        alignItems: 'center',
    },
    bookNowText: {
        color: '#fff',
        fontSize: 16,
        fontFamily: 'Poppins-SemiBold',
    },
});