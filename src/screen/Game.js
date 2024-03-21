import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { ArrowLeftCircleIcon, ArrowRightCircleIcon } from 'react-native-heroicons/solid'; 

const Game = () => {
  const navigation = useNavigation();

 
  const allGames = [
    { id: 1, title: 'FIFA 22' },
    { id: 2, title: 'Need for Speed: Rivals' },
    { id: 3, title: 'PES 22' },
    { id: 4, title: '007:Nightfire' },
    { id: 5, title: 'Don Bradman Cricket 20' },
    { id: 6, title: 'Call of Duty: Finest Hour' },
    { id: 7, title: 'Gran Turismo 2' },
    { id: 8, title: 'Prince of Persia: Forgotten Sands' },
    { id: 9, title: 'Cricket 2007' },
    { id: 10, title: '007:Bloodstone' },
    { id: 11, title: 'FIFA 23' },
    { id: 12, title: 'Need for Speed: The Run' },
    { id: 13, title: 'PES 23' },
    { id: 14, title: '007:Legends' },
    { id: 15, title: 'Don Bradman Cricket 19' },
    { id: 16, title: 'Call of Duty: Modern Warefare 3' },
    { id: 17, title: 'Battlefield Bad Company 2' },
    { id: 18, title: 'Sniper Elite 3' },
    { id: 19, title: 'Cricket 2005' },
    { id: 20, title: 'Forza Horizon 5' },
    { id: 21, title: 'Call of Duty 4: Modern Warefare ' },
    { id: 22, title: 'Gran Turismo ' },
    { id: 23, title: 'Fifa Street' },
    { id: 24, title: 'Street Cricket' },
    { id: 25, title: 'DriveClub' },
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 11;

  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;

  const games = allGames.slice(startIndex, endIndex);

  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => navigateToGamePage(item)}>
      <View style={styles.item}>
        <Text style={styles.title}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );

  const goToNextPage = () => {
    setCurrentPage(currentPage + 1);
  };

  const goToPrevPage = () => {
    setCurrentPage(currentPage - 1);
  };

  const navigateToGamePage = (game) => {
    navigation.navigate('GamePage');
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={games}
        renderItem={renderItem}
        keyExtractor={item => item.id.toString()}
      />
      <View style={styles.pagination}>
        <TouchableOpacity onPress={goToPrevPage} disabled={currentPage === 1}>
          <ArrowLeftCircleIcon
            style={[styles.buttonIcon, currentPage === 1 && styles.disabled]}
          />
        </TouchableOpacity>
        <Text style={styles.pageText}>Page {currentPage}</Text>
        <TouchableOpacity onPress={goToNextPage} disabled={endIndex >= allGames.length}>
          <ArrowRightCircleIcon
            style={[styles.buttonIcon, endIndex >= allGames.length && styles.disabled]}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 3,
    backgroundColor: '#fff',
  },
  item: {
    backgroundColor: '#fff',
    padding: 10,
    marginVertical: 8,
    marginHorizontal: 8,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
  },
  title: {
    fontSize: 18,
    color: 'black',
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginVertical: 16,
  },
  buttonIcon: {
    width: 28,
    height: 28,
    color: 'black',
  },
  pageText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  disabled: {
    color: 'lightgray',
  },
});

export default Game;
