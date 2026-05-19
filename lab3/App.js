import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TextInput, TouchableOpacity, ScrollView, FlatList, Dimensions } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator, DrawerContentScrollView, DrawerItemList } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AntDesign, Entypo, FontAwesome, MaterialIcons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

// ================= 1. Home Screen (Like the Image) =================
const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView style={styles.homeContainer}>
      {/* Header Image Area */}
      <View style={styles.heroSection}>
        <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=1000&auto=format&fit=crop' }} 
          style={styles.heroImage} 
        />
        <View style={styles.heroOverlay}>
          <Text style={styles.heroTitle}>SWIPE ME!</Text>
          <Text style={styles.heroSub}>Hope you enjoy our latest item!</Text>
        </View>
      </View>

      {/* Welcome Area */}
      <View style={styles.welcomeSection}>
        <Text style={styles.welcomeTitle}>Welcome, stranger!</Text>
        <Text style={styles.welcomeText}>
          A user experience, design focused template, created to make navigating as easy and as comfortable as possible even on huge screens! Swipe me to the right!
        </Text>
        <View style={styles.socialIcons}>
          <TouchableOpacity style={[styles.socialIconBtn, { backgroundColor: '#3b5998' }]}><FontAwesome name="facebook" size={20} color="#fff" /></TouchableOpacity>
          <TouchableOpacity style={[styles.socialIconBtn, { backgroundColor: '#db4a39' }]}><FontAwesome name="google-plus" size={20} color="#fff" /></TouchableOpacity>
          <TouchableOpacity style={[styles.socialIconBtn, { backgroundColor: '#00acee' }]}><FontAwesome name="twitter" size={20} color="#fff" /></TouchableOpacity>
        </View>
      </View>

      {/* Services Area */}
      <View style={styles.servicesHeader}>
        <Text style={styles.servicesTitle}>SERVICES</Text>
        <Text style={styles.servicesSub}>The things we love to do, for you!</Text>
        <AntDesign name="setting" size={24} color="#fff" style={styles.servicesIcon} />
      </View>
      
      <View style={styles.serviceItem}>
         <Image source={{ uri: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=200&auto=format&fit=crop' }} style={styles.serviceImg} />
         <View style={{flex: 1}}>
           <Text style={styles.serviceItemTitle}>Mobile app feel</Text>
           <Text style={styles.serviceItemDesc}>Lorem Ipsum is simply dummy text of the printing and typeset.</Text>
         </View>
      </View>
    </ScrollView>
  );
};

// ================= 2. Movies List API Screen =================
const MoviesListScreen = ({ navigation }) => {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    fetch('https://api.themoviedb.org/3/movie/popular?api_key=aa6fc65fcedb7431af3ac2fbe6484cd0&language=en-US&page=1')
      .then(res => res.json())
      .then(data => setMovies(data.results));
  }, []);

  return (
    <View style={styles.moviesContainer}>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.movieCard} onPress={() => navigation.navigate('MovieDetails', { id: item.id })}>
            <Image source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }} style={styles.movieImage} />
            <View style={styles.movieInfo}>
              <Text style={styles.movieTitle}>{item.title}</Text>
              <Text style={styles.movieVote}>👍 {item.vote_count}</Text>
            </View>
            <AntDesign name="right" size={20} color="#ccc" />
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

// ================= 3. Single Movie Screen =================
const MovieDetailsScreen = ({ route }) => {
  const { id } = route.params;
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=aa6fc65fcedb7431af3ac2fbe6484cd0`)
      .then(res => res.json())
      .then(data => setMovie(data));
  }, [id]);

  if (!movie) return <View style={styles.loading}><Text>Loading...</Text></View>;

  return (
    <ScrollView style={styles.detailsContainer}>
      <Image source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }} style={styles.detailsImage} />
      <Text style={styles.detailsTitle}>{movie.title}</Text>
      <Text style={styles.detailsOverview}>{movie.overview}</Text>
    </ScrollView>
  );
};

// ================= 4. Contact Us Screen (Like the Image) =================
const ContactUsScreen = () => {
  return (
    <ScrollView style={styles.contactContainer}>
      <Image source={{ uri: 'https://maps.googleapis.com/maps/api/staticmap?center=Seattle,WA&zoom=13&size=600x300&maptype=roadmap&key=YOUR_API_KEY' }} style={styles.mapImage} />
      
      <View style={styles.formContainer}>
        <Text style={styles.formTitle}>Send us an email!</Text>
        <Text style={styles.formDesc}>Use the form to send us a message, it's AJAX and PHP powered and it's easy to use!</Text>

        <TextInput style={styles.input} placeholder="Name:" placeholderTextColor="#999" />
        <TextInput style={styles.input} placeholder="Email:" placeholderTextColor="#999" />
        <TextInput style={[styles.input, styles.textArea]} placeholder="Message:" placeholderTextColor="#999" multiline numberOfLines={4} />
        
        <TouchableOpacity style={styles.submitBtn}>
          <Text style={styles.submitText}>SUBMIT</Text>
        </TouchableOpacity>

        <Text style={styles.contactInfoTitle}>Contact Information</Text>
      </View>
    </ScrollView>
  );
};

// ================= Custom Drawer Content =================
const CustomDrawerContent = (props) => {
  return (
    <DrawerContentScrollView {...props} style={styles.drawerStyle}>
      <View style={styles.drawerHeader}>
        <View style={styles.drawerIcons}>
          <FontAwesome name="facebook" size={16} color="#aaa" />
          <FontAwesome name="twitter" size={16} color="#aaa" />
          <FontAwesome name="phone" size={16} color="#aaa" />
          <FontAwesome name="envelope" size={16} color="#aaa" />
        </View>
        <Image source={{ uri: 'https://images.unsplash.com/photo-1520694478166-daaaaec95b69?q=80&w=150&auto=format&fit=crop' }} style={styles.profilePic} />
        <Text style={styles.profileName}>APPBAR</Text>
        <Text style={styles.profileSub}>Elegant mobile interfaces</Text>
      </View>
      <DrawerItemList {...props} />
    </DrawerContentScrollView>
  );
};

// ================= NAVIGATION =================
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const MoviesStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Popular Movies" component={MoviesListScreen} options={{ headerShown: false }} />
    <Stack.Screen name="MovieDetails" component={MovieDetailsScreen} options={{ title: 'Movie Details' }} />
  </Stack.Navigator>
);

export default function App() {
  return (
    <NavigationContainer>
      <Drawer.Navigator 
        initialRouteName="Homepage"
        drawerContent={(props) => <CustomDrawerContent {...props} />}
        screenOptions={{
          headerStyle: { backgroundColor: '#fff' },
          headerTintColor: '#333',
          headerTitleAlign: 'center',
          headerTitleStyle: { fontWeight: 'bold' },
          drawerActiveTintColor: '#4caf50',
          drawerInactiveTintColor: '#aaa',
          drawerStyle: { backgroundColor: '#222629' },
          drawerLabelStyle: { fontSize: 16 }
        }}
      >
        <Drawer.Screen 
          name="Homepage" 
          component={HomeScreen} 
          options={{ title: 'APPBAR', drawerIcon: ({ color }) => <Entypo name="home" size={20} color={color} /> }} 
        />
        <Drawer.Screen 
          name="Movies" 
          component={MoviesStack} 
          options={{ title: 'Movies', drawerIcon: ({ color }) => <MaterialIcons name="local-movies" size={20} color={color} /> }} 
        />
        <Drawer.Screen 
          name="Contact" 
          component={ContactUsScreen} 
          options={{ title: 'Contact Us', drawerIcon: ({ color }) => <AntDesign name="mail" size={20} color={color} /> }} 
        />
      </Drawer.Navigator>
    </NavigationContainer>
  );
}

// ================= STYLES =================
const styles = StyleSheet.create({
  // Home
  homeContainer: { flex: 1, backgroundColor: '#fff' },
  heroSection: { height: 250, position: 'relative' },
  heroImage: { width: '100%', height: '100%', resizeMode: 'cover' },
  heroOverlay: { position: 'absolute', bottom: 20, left: 20 },
  heroTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  heroSub: { color: '#ddd', fontSize: 14 },
  welcomeSection: { padding: 30, alignItems: 'center' },
  welcomeTitle: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  welcomeText: { textAlign: 'center', color: '#666', lineHeight: 22, marginBottom: 20 },
  socialIcons: { flexDirection: 'row', gap: 15 },
  socialIconBtn: { width: 40, height: 40, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  servicesHeader: { backgroundColor: '#111', padding: 20, position: 'relative' },
  servicesTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
  servicesSub: { color: '#888', fontSize: 12, marginTop: 5 },
  servicesIcon: { position: 'absolute', right: 20, top: 20 },
  serviceItem: { flexDirection: 'row', padding: 20, borderBottomWidth: 1, borderColor: '#eee' },
  serviceImg: { width: 60, height: 60, borderRadius: 30, marginRight: 15 },
  serviceItemTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  serviceItemDesc: { color: '#777', fontSize: 13, lineHeight: 18 },

  // Movies
  moviesContainer: { flex: 1, backgroundColor: '#f8f8f8', padding: 10 },
  movieCard: { flexDirection: 'row', backgroundColor: '#fff', marginBottom: 10, borderRadius: 10, padding: 10, alignItems: 'center', elevation: 2 },
  movieImage: { width: 70, height: 100, borderRadius: 8 },
  movieInfo: { flex: 1, marginLeft: 15 },
  movieTitle: { fontSize: 16, fontWeight: 'bold', color: '#333', marginBottom: 5 },
  movieVote: { color: '#777' },

  // Details
  loading: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  detailsContainer: { flex: 1, backgroundColor: '#fff', padding: 20 },
  detailsImage: { width: '100%', height: 400, borderRadius: 15, resizeMode: 'cover', marginBottom: 20 },
  detailsTitle: { fontSize: 24, fontWeight: 'bold', color: '#333', marginBottom: 15, textAlign: 'center' },
  detailsOverview: { fontSize: 16, color: '#555', lineHeight: 24, textAlign: 'center' },

  // Contact
  contactContainer: { flex: 1, backgroundColor: '#fff' },
  mapImage: { width: '100%', height: 200, backgroundColor: '#ddd' },
  formContainer: { padding: 20 },
  formTitle: { fontSize: 20, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  formDesc: { color: '#777', fontSize: 14, marginBottom: 20, lineHeight: 20 },
  input: { borderWidth: 1, borderColor: '#eee', borderRadius: 5, padding: 12, marginBottom: 15, backgroundColor: '#fafafa' },
  textArea: { height: 100, textAlignVertical: 'top' },
  submitBtn: { backgroundColor: '#5cb85c', padding: 15, borderRadius: 5, alignItems: 'center', marginTop: 10 },
  submitText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  contactInfoTitle: { marginTop: 30, fontSize: 16, fontWeight: 'bold', color: '#333' },

  // Drawer
  drawerStyle: { backgroundColor: '#222629' },
  drawerHeader: { padding: 20, alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#333', marginBottom: 10 },
  drawerIcons: { flexDirection: 'row', width: '100%', justifyContent: 'space-around', marginBottom: 20, paddingHorizontal: 20 },
  profilePic: { width: 80, height: 80, borderRadius: 40, marginBottom: 15, borderWidth: 2, borderColor: '#4caf50' },
  profileName: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  profileSub: { color: '#888', fontSize: 12 }
});
