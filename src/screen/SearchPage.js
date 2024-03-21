import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SelectList } from 'react-native-dropdown-select-list';
import { Bars3CenterLeftIcon, MagnifyingGlassIcon } from 'react-native-heroicons/outline';

const SearchPage = () => {
  const navigation = useNavigation();
  const [selectedFilter, setSelectedFilter] = useState(null); 
  const [selectedGenre, setSelectedGenre] = useState(""); 
  const [selectedPlatform, setSelectedPlatform] = useState(""); 
  const [SelectedPublisher, setSelectedPublisher] = useState(""); 
  
  const filters = [
    { key: 'genre', label: 'Genre' },
    { key: 'platform', label: 'Platform' },
    { key: 'publisher', label: 'Publisher' },
  ];

  const genres = [
    { key: 'action', label: 'Action' },
    { key: 'adventure', label: 'Adventure' },
    { key: 'arcade', label: 'Arcade' },
    { key: 'fps', label: 'FPS' },
    { key: 'racing', label: 'Racing' },
    { key: 'simulator', label: 'Simulator' },
    { key: 'sports', label: 'Sports' },
    
  ];

  const platforms = [
    { key: 'xbox', label: 'Xbox' },
    { key: 'xbox360', label: 'Xbox360' },
    { key: 'playstation', label: 'Playstation' },
    { key: 'playstation 2', label: 'Playstation 2' },
    { key: 'playstation 3', label: 'Playstation 3' },
    { key: 'nintendo wii', label: 'Nintendo Wii' },
    { key: 'nintendo 64', label: 'Nintendo 64' },
    { key: 'nintendo gamecube', label: 'Nintendo Gamecube' },
    { key: 'windows', label: 'Windows' },
    
  ];
  const publisher = [
    { key: 'activision', label: 'Activision' },
    { key: 'atari', label: 'Atari' },
    { key: 'capcom', label: 'Capcom' },
    { key: 'electronicarts', label: 'Electronic Arts' },
    { key: 'konami', label: 'Konami' },
    { key: 'sega', label: 'Sega' },
    { key: 'ubisoft', label: 'Ubisoft' },
    
  ];

 
  return (
    <View style={{ flex: 1, backgroundColor: 'white' }}>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginTop: 8 }}>
        <View style={{ flex: 1, alignItems: 'center' }}>
          <Text style={{ color: 'black', fontSize: 24, fontFamily: 'OCR A Extended Regular' }}>
            Search
          </Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginHorizontal: 16, marginTop: 20 }}>
        <TextInput
          style={{ flex: 1, borderWidth: 1, borderColor: 'black', borderRadius:30, paddingHorizontal: 10, paddingVertical: 8 }}
          placeholder="Search..."
          onChangeText={(text) => {}}
        />
      <TouchableOpacity style={{ marginLeft: 8 }}>
          <MagnifyingGlassIcon size={24} strokeWidth={2} color="black" />
        </TouchableOpacity>
      </View>
      <View style={{ marginHorizontal: 16, marginTop: 20 }}>
        <SelectList 
          setSelected={(val) => setSelectedFilter(val)} 
          data={filters.map(filter => filter.label)} 
          save="key"
        />
        {selectedFilter === 'Genre' && (
          <View>
            <Text>Select Genre</Text>
            <SelectList 
              setSelected={(val) => setSelectedGenre(val)} 
              data={genres.map(genre => genre.label)}
              save="key"
            />
          </View>
        )}
        {selectedFilter === 'Platform' && (
          <View>
            <Text>Select Platform</Text>
            <SelectList 
              setSelected={(val) => setSelectedPlatform(val)} 
              data={platforms.map(platform => platform.label)} 
              save="key"
            />
          </View>
        )}
       {selectedFilter === 'Publisher' && (
          <View>
            <Text>Select Publisher</Text>
            <SelectList 
              setSelected={(val) => setSelectedPublisher(val)} 
              data={publisher.map(publisher => publisher.label)} 
              save="key"
            />
          </View>
        )}
      </View>
    </View>
  );
};

export default SearchPage;
