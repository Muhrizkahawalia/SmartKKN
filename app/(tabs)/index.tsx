import { ScrollView } from "react-native";
import { Card, Text } from "react-native-paper";

export default function DashboardScreen() {
  return (
    <ScrollView style={{ flex: 1, padding: 16 }}>
      <Text
        variant="headlineMedium"
        style={{ marginBottom: 16 }}
      >
        SmartKKN Dashboard
      </Text>

      <Card style={{ marginBottom: 12 }}>
        <Card.Content>
          <Text variant="titleMedium">
            Total Program Kerja
          </Text>
          <Text variant="headlineSmall">
            12
          </Text>
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 12 }}>
        <Card.Content>
          <Text variant="titleMedium">
            Dana Kelompok
          </Text>
          <Text variant="headlineSmall">
            Rp 5.000.000
          </Text>
        </Card.Content>
      </Card>

      <Card style={{ marginBottom: 12 }}>
        <Card.Content>
          <Text variant="titleMedium">
            Progress KKN
          </Text>
          <Text variant="headlineSmall">
            65%
          </Text>
        </Card.Content>
      </Card>

      <Card>
        <Card.Content>
          <Text variant="titleMedium">
            Agenda Terdekat
          </Text>
          <Text>
            Survey UMKM Desa Kronjo
          </Text>
        </Card.Content>
      </Card>
    </ScrollView>
  );
}