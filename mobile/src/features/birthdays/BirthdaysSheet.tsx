/**
 * The header cake opens this: client birthdays in three tabs, as on the web
 * (Past · Today · Tomorrow), opening on whichever has people (Today first).
 * Today's rows carry "Send wish" — WhatsApp with the web's greeting, logged on
 * the client's timeline. A row opens the client.
 */
import React from "react";
import { View, Pressable, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";
import { BottomSheet } from "../../components/ui/BottomSheet";
import { Segmented } from "../../components/ui/Segmented";
import { Text } from "../../components/ui/Text";
import { toast } from "../../lib/toast";
import { openWhatsApp } from "../activities/whatsapp";
import { palette, spacing, radius, fontWeight } from "../../theme/tokens";
import { toneColors } from "../../theme";
import { useBirthdays, wishText, birthdayLabel, type BirthdayBucket, type BirthdayItem } from "./api";

export function BirthdaysSheet({ visible, onClose }: { visible: boolean; onClose: () => void }) {
  const router = useRouter();
  const { data, isLoading, isError, refetch } = useBirthdays();
  const [tab, setTab] = React.useState<BirthdayBucket | null>(null);
  const [wished, setWished] = React.useState<Set<string>>(new Set());

  const b = data ?? { today: [], tomorrow: [], past: [] };
  const firstWithPeople: BirthdayBucket = b.today.length ? "today" : b.tomorrow.length ? "tomorrow" : b.past.length ? "past" : "today";
  const current = tab ?? firstWithPeople;
  const rows = b[current];

  React.useEffect(() => { if (!visible) setTab(null); }, [visible]);

  const openClient = (it: BirthdayItem) => {
    onClose();
    router.push(`/m/investors/${it.id}` as any);
  };

  const wish = (it: BirthdayItem) => {
    const ok = openWhatsApp({ phone: it.waPhone, text: wishText(it.name), subjectType: "investor", subjectId: it.id, name: it.name, purpose: "Birthday wish" });
    if (!ok) return toast.error("No mobile number on file");
    setWished((s) => new Set(s).add(it.id));
  };

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Birthdays">
      <Segmented<BirthdayBucket>
        options={[
          { key: "past", label: `Past (${b.past.length})` },
          { key: "today", label: `Today (${b.today.length})` },
          { key: "tomorrow", label: `Tomorrow (${b.tomorrow.length})` },
        ]}
        value={current}
        onChange={setTab}
      />

      {isLoading ? (
        <Text variant="body" tone="muted" style={styles.empty}>Loading…</Text>
      ) : isError ? (
        <Pressable accessibilityRole="button" onPress={() => refetch()} style={styles.empty}>
          <Text variant="body" tone="danger">Couldn't load birthdays.</Text>
          <Text tone="brand" style={{ marginTop: 4 }}>Try again</Text>
        </Pressable>
      ) : rows.length === 0 ? (
        <View style={styles.empty}>
          <Feather name="gift" size={20} color={palette.faint} />
          <Text variant="body" tone="muted" style={{ marginTop: spacing.sm }}>
            {current === "today" ? "No birthdays today." : current === "tomorrow" ? "No birthdays tomorrow." : "No birthdays in the last 30 days."}
          </Text>
        </View>
      ) : (
        <ScrollView style={{ maxHeight: 420, marginTop: spacing.sm }} nestedScrollEnabled>
          {rows.map((it, i) => (
            <View key={it.id} style={[styles.row, i < rows.length - 1 && styles.divider]}>
              <Pressable accessibilityRole="link" style={{ flex: 1, minHeight: 44, justifyContent: "center" }} onPress={() => openClient(it)}>
                <Text variant="body" numberOfLines={1} style={{ fontWeight: fontWeight.semibold }}>{it.name}</Text>
                <Text variant="caption" tone="muted">
                  {[birthdayLabel(it.dob), it.turning ? (current === "past" ? `turned ${it.turning}` : `turns ${it.turning}`) : null].filter(Boolean).join(" · ")}
                </Text>
              </Pressable>
              {current === "today" ? (
                wished.has(it.id) ? (
                  <View style={styles.wished}><Feather name="check" size={14} color={toneColors("success").fg} /><Text variant="caption" style={{ color: toneColors("success").fg }}>Wished</Text></View>
                ) : (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Send birthday wish to ${it.name}`}
                    disabled={!it.waPhone}
                    onPress={() => wish(it)}
                    style={[styles.wishBtn, !it.waPhone && { opacity: 0.45 }]}
                  >
                    <Feather name="message-circle" size={14} color={toneColors("success").fg} />
                    <Text variant="caption" style={{ color: toneColors("success").fg, fontWeight: fontWeight.semibold }}>{it.waPhone ? "Send wish" : "No mobile"}</Text>
                  </Pressable>
                )
              ) : null}
            </View>
          ))}
        </ScrollView>
      )}
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  empty: { alignItems: "center", paddingVertical: spacing.xl },
  row: { flexDirection: "row", alignItems: "center", gap: spacing.md, paddingVertical: spacing.sm },
  divider: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: palette.lineSoft },
  wishBtn: { flexDirection: "row", alignItems: "center", gap: 6, minHeight: 36, paddingHorizontal: spacing.md, borderRadius: radius.pill, backgroundColor: toneColors("success").bg },
  wished: { flexDirection: "row", alignItems: "center", gap: 4, minHeight: 36, paddingHorizontal: spacing.sm },
});
