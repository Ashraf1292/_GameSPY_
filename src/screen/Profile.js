import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { PencilIcon, CameraIcon } from 'react-native-heroicons/outline';
import { ArrowLeftStartOnRectangleIcon } from 'react-native-heroicons/solid';
import { launchImageLibrary } from 'react-native-image-picker';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from "@react-native-firebase/storage";

const Profile = () => {
    const navigation = useNavigation();
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [dateOfBirth, setDateOfBirth] = useState(null); 
    const [profilePic, setProfilePic] = useState('');
    const [selectedConsole, setSelectedConsole] = useState('');

    useEffect(() => {
        const fetchUserData = async () => {
            const user = auth().currentUser;
            if (user) {
                setUserName(user.displayName || '');
                setUserEmail(user.email || '');
    
                const userData = await firestore()
                    .collection('users')
                    .doc(user.uid)
                    .get();
                const userDataObj = userData.data();
                if (userDataObj) {
                    setProfilePic(userDataObj.profilePicture || '');
                    setUserName(userDataObj.username || ''); 
                    setSelectedConsole(userDataObj.console || ''); 
                    
                    if (userDataObj.dateOfBirth) {
                        const dob = userDataObj.dateOfBirth.toDate();
                        const formattedDOB = new Date(dob.getFullYear(), dob.getMonth(), dob.getDate());
                        setDateOfBirth(formattedDOB);
                    }
                }
            }
        };
    
        fetchUserData();
    }, []);

    const goBack = () => {
        navigation.goBack();
    };

    const goToEditProfile = () => {
        navigation.navigate('EditProfile');
    };

    const handleChoosePhoto = () => {
        launchImageLibrary({ noData: true }, async (response) => {
            if (response && response.assets && response.assets.length > 0) {
                const selectedImage = response.assets[0]; 
    
                const user = auth().currentUser;
                if (user) {
                    const uid = user.uid;
                    const imageUri = selectedImage.uri;
    
                    const imageName = `profile_picture_${uid}`;
                    const storageRef = storage().ref(`profile_pictures/${imageName}`);
                    try {
                        await storageRef.putFile(imageUri);
                        console.log('Image uploaded to Firebase Storage');
    
                        const imageUrl = await storageRef.getDownloadURL();
    
                        await firestore()
                            .collection('users')
                            .doc(uid)
                            .update({
                                profilePicture: imageUrl,
                            });
                        console.log('Profile picture URL updated in Firestore');
                        setProfilePic(imageUrl); 
                    } catch (error) {
                        console.error('Error uploading image to Firebase Storage:', error);
                    }
                }
            } else {
                console.error('Invalid image response:', response);
            }
        });
    };
    
    const handleSignOut = () => {
        auth()
            .signOut()
            .then(() => {
                console.log('User signed out!');
                navigation.reset({
                    index: 0,
                    routes: [{ name: 'Welcome' }]
                });
            })
            .catch(error => console.error('Error signing out:', error));
    };

    return (
        <View style={{ flex: 1, backgroundColor: 'white' }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: 16, marginTop: 8 }}>
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                    <Text style={{ color: 'black', fontSize: 24, fontFamily: 'OCR A Extended Regular' }}>
                        Profile
                    </Text>
                </View>
                <TouchableOpacity onPress={goToEditProfile} style={{ position: 'absolute', right: -10, top: 6 }}>
                    <PencilIcon size={28} strokeWidth={2} color="black" />
                </TouchableOpacity>
            </View>

            <View style={{ alignItems: 'center', marginTop: 20 }}>
                <Image source={{ uri: profilePic }} style={{ width: 120, height: 120, borderRadius: 60 }} />
                <Text style={{ color: 'gray', fontSize: 18, marginTop: 5 }}>
                    {userName} 
                </Text>
                <Text style={{ color: 'gray', fontSize: 16, marginTop: 5 }}>
                    {userEmail} 
                </Text>
                {dateOfBirth && (
                    <Text style={{ color: 'gray', fontSize: 16, marginTop: 5 }}>
                        Date of Birth: {dateOfBirth.toDateString()} 
                    </Text>
                )}
                {selectedConsole && (
                    <Text style={{ color: 'gray', fontSize: 16, marginTop: 5 }}>
                        Favourite Console: {selectedConsole} 
                    </Text>
                )}
            </View>
            <View style={{ marginHorizontal: 16, marginTop: 20 }}>
                <Text style={{ color: 'black', fontSize: 18, marginBottom: 10 }}>
                    About me
                </Text>
                <Text style={{ color: 'gray', fontSize: 16, lineHeight: 24 }}>
                    I am a passionate gamer. I love to explore new games and share my reviews on GameSPY. My favorite genres are RPG, FPS, and strategy.
                </Text>
            </View>
            <View style={{ marginHorizontal: 16, marginTop: 20 }}>
                <Text style={{ color: 'black', fontSize: 18, marginBottom: 10 }}>
                    My games
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                    <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/en/8/82/007_-_Nightfire_Coverart.png' }} style={{ width: 80, height: 80, borderRadius: 10 }} />
                    <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/en/3/30/From_Russia_with_Love_game_cover.jpg' }} style={{ width: 80, height: 80, borderRadius: 10 }} />
                    <Image source={{ uri: 'https://upload.wikimedia.org/wikipedia/en/3/36/Blood_Stone_cover.jpg' }} style={{ width: 80, height: 80, borderRadius: 10 }} />
                </View>
            </View>
            <TouchableOpacity onPress={handleChoosePhoto} style={{ position: 'absolute', right: 16, bottom: 16, backgroundColor: '#DE3F28', padding: 10, borderRadius: 10 }}>
                <CameraIcon size={30} strokeWidth={2} color="white" />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleSignOut} style={{ position: 'absolute', left: 16, top: 12 }}>
                <ArrowLeftStartOnRectangleIcon style={{ color: 'black'}} />
            </TouchableOpacity>
            <Text style={{ position: 'absolute', left: 16, top: 40, color: 'black', fontSize: 14 }}>Logout</Text>
        </View>
    );
};

export default Profile