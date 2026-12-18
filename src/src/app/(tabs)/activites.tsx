import { useLocalSearchParams } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';
import { CarteActivite } from '../../components/CarteActivite';

export default function ListeActivites() {
  const p = useLocalSearchParams<{categorie?:string|string[];disponibles?:string|string[]}>();
  const categorie = Array.isArray(p.categorie) ? p.categorie[0] : p.categorie;
  const disponibles = Array.isArray(p.disponibles) ? p.disponibles[0] : p.disponibles;
  const resultat = activites.filter(a =>
    (!categorie || a.categorie.toLowerCase() === categorie.toLowerCase()) &&
    (disponibles !== '1' || a.placesRestantes > 0)
  );
  return <View style={s.page}>
    <Text style={s.title}>{categorie ? `Catégorie : ${categorie}` : 'Toutes les activités'}</Text>
    <Text style={s.count}>{resultat.length} activité(s)</Text>
    {resultat.length === 0
      ? <Text style={s.empty}>Aucune activité ne correspond à ce filtre.</Text>
      : <FlatList data={resultat} keyExtractor={item=>item.id}
          renderItem={({item})=><CarteActivite activite={item}/>} contentContainerStyle={{paddingBottom:20}} />}
  </View>;
}
const s=StyleSheet.create({page:{flex:1,padding:16,backgroundColor:'#F3F7FC'},title:{fontSize:23,fontWeight:'800',color:'#123B75'},count:{color:'#63748A',marginTop:5,marginBottom:14},empty:{marginTop:24,color:'#A33A3A',backgroundColor:'#FDECEC',padding:14,borderRadius:10}});
