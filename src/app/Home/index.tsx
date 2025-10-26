import { View, Image, TouchableOpacity, Text, FlatList } from "react-native";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Filter } from "@/components/Filter";
import { Item } from "@/components/Item";
import { styles } from "./styles";

import { FilterStatus } from "@/types/FilterStatus";

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PENDING, FilterStatus.DONE];
const ITEMS = [
  {
    id: "1",
    status: FilterStatus.DONE,
    description: "Comprar café",
  },
  {
    id: "2",
    status: FilterStatus.PENDING,
    description: "Comprar acucar",
  },
  {
    id: "3",
    status: FilterStatus.PENDING,
    description: "Comprar macarrao",
  },
    {
    id: "4",
    status: FilterStatus.DONE,
    description: "Comprar café",
  },
  {
    id: "5",
    status: FilterStatus.PENDING,
    description: "Comprar acucar",
  },
  {
    id: "6",
    status: FilterStatus.PENDING,
    description: "Comprar macarrao",
  },
];

export function Home() {
  return (
    <View style={styles.container}>
      <Image style={styles.logo} source={require("@/assets/logo.png")} />
      <View style={styles.form}>
        <Input placeholder="O que vc precisa comprar" />
        <Button title="Entrar" onPress={() => null} />
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter key={status} status={status} isActive />
          ))}
          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={ITEMS}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Item
              data={{ status: item.status, description: item.description }}
              OnStatus={() => console.log("muda estatus")}
              onRemove={() => console.log("remover")}
            
            />
          )}
          showsVerticalScrollIndicator={false}
          ItemSeparatorComponent={
            () => <View style={styles.separator} />
          }
          contentContainerStyle={
            styles.listContent
          }
          ListEmptyComponent={() => <Text style={styles.empty}>Nenhum Item aqui</Text>}
        />
      </View>
    </View>
  );
}
