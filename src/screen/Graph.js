import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { BarChart } from "react-native-gifted-charts";
import firestore from '@react-native-firebase/firestore';
import moment from 'moment';

const App = () => {
    const [barData, setBarData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPostData = async () => {
            try {

                const today = moment().startOf('day'); 
                const sevenDaysAgo = moment().subtract(6, 'days').startOf('day'); 

                const snapshot = await firestore()
                    .collection('posts')
                    .where('timestamp', '>=', sevenDaysAgo.toDate())
                    .where('timestamp', '<=', today.clone().endOf('day').toDate()) 
                    .get();

                const postCounts = Array(7).fill(0);

                snapshot.forEach(doc => {
                    const postDate = moment(doc.data().timestamp.toDate()).startOf('day');
                    const dayIndex = today.diff(postDate, 'days');

                    if (dayIndex >= 0 && dayIndex < 7) {
                        postCounts[dayIndex]++; 
                    }
                });

                const formattedData = postCounts.reverse().map((count, index) => ({
                    value: count,
                    label: moment().subtract(6 - index, 'days').format('ddd'),
                    frontColor: index % 2 === 0 ? '#177AD5' : '#DE3F28' 
                }));

                setBarData(formattedData);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching post data:', error);
            }
        };

        fetchPostData();
    }, []);

    if (loading) {
        return <ActivityIndicator size="large" color="#177AD5" />;
    }

    return (
        <View>
            <Text style={{ fontSize: 14,
        textAlign: 'center',
        marginBottom: 80,
        marginTop: 20,
        color: '#333',}}>
               Number Of posts done in the last 7 days.
            </Text>
            <BarChart
                barWidth={22}
                noOfSections={3}
                barBorderRadius={4}
                frontColor="lightgray"
                data={barData}
                yAxisThickness={0}
                xAxisThickness={0}
            />
        </View>
    );
};

export default App;
