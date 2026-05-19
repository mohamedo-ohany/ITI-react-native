import 'react-native-gesture-handler';
import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AntDesign } from '@expo/vector-icons';
import { configureStore, createSlice } from '@reduxjs/toolkit';
import { Provider, useDispatch, useSelector } from 'react-redux';

// ================= REDUX SETUP =================
const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: { movies: [] },
  reducers: {
    toggleFavorite: (state, action) => {
      const movie = action.payload;
      const index = state.movies.findIndex((m) => m.id === movie.id);
      if (index >= 0) state.movies.splice(index, 1); // Remove
      else state.movies.push(movie); // Add
    },
  },
});
const { toggleFavorite } = favoritesSlice.actions;
const store = configureStore({ reducer: { favorites: favoritesSlice.reducer } });

// ================= SCREENS =================

const MoviesListScreen = ({ navigation }) => {
  const [movies, setMovies] = useState([]);
  const dispatch = useDispatch();
  const favoriteMovies = useSelector((state) => state.favorites.movies);

  useEffect(() => {
    fetch('https://api.themoviedb.org/3/movie/popular?api_key=aa6fc65fcedb7431af3ac2fbe6484cd0&language=en-US&page=1')
      .then(res => res.json())
      .then(data => setMovies(data.results));
  }, []);

  const isFav = (id) => favoriteMovies.some((m) => m.id === id);

  return (
    <View style={styles.container}>
      <FlatList
        data={movies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
              <Text>👍 {item.vote_count}</Text>
            </View>
            <TouchableOpacity onPress={() => dispatch(toggleFavorite(item))}>
              <AntDesign name={isFav(item.id) ? "heart" : "hearto"} size={28} color={isFav(item.id) ? "orange" : "gray"} />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

const FavoritesScreen = () => {
  const favoriteMovies = useSelector((state) => state.favorites.movies);
  const dispatch = useDispatch();

  if (favoriteMovies.length === 0) return <Text style={styles.emptyText}>No favorites yet!</Text>;

  return (
    <View style={styles.container}>
      <FlatList
        data={favoriteMovies}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: `https://image.tmdb.org/t/p/w500${item.poster_path}` }} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.title}>{item.title}</Text>
            </View>
            <TouchableOpacity onPress={() => dispatch(toggleFavorite(item))}>
               <AntDesign name="heart" size={28} color="orange" />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
};

// ================= NAVIGATION =================
const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const MoviesStack = () => {
  const favoriteMovies = useSelector((state) => state.favorites.movies);

  return (
    <Stack.Navigator>
      <Stack.Screen 
        name="Popular" 
        component={MoviesListScreen} 
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

const MainApp = () => {
  const favoriteMovies = useSelector((state) => state.favorites.movies);

  return (
    <NavigationContainer>
      <Drawer.Navigator initialRouteName="Movies">
        <Drawer.Screen 
          name="Movies" 
          component={MoviesStack} 
          options={({ navigation }) => ({
            title: 'Popular Movies',
            headerRight: () => (
              <TouchableOpacity onPress={() => navigation.navigate('Favorites')} style={styles.headerIcon}>
                <Text style={styles.countText}>{favoriteMovies.length}</Text>
                <AntDesign name="heart" size={24} color="orange" />
              </TouchableOpacity>
            )
          })}
        />
        <Drawer.Screen name="Favorites" component={FavoritesScreen} />
      </Drawer.Navigator>
    </NavigationContainer>
  );
};

export default function App() {
  return (
    <Provider store={store}>
      <MainApp />
    </Provider>
  );
}

// ================= STYLES =================
const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },
  card: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, backgroundColor: '#f4f4f4', padding: 10, borderRadius: 10 },
  image: { width: 60, height: 90, borderRadius: 8 },
  info: { flex: 1, marginLeft: 15 },
  title: { fontSize: 16, fontWeight: 'bold' },
  headerIcon: { flexDirection: 'row', alignItems: 'center', marginRight: 15 },
  countText: { marginRight: 5, fontSize: 18, fontWeight: 'bold' },
  emptyText: { textAlign: 'center', marginTop: 50, fontSize: 18, fontWeight: 'bold' }
});
