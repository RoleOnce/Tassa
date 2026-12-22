import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '../common/Button';
import { ChipSelect, type ChipOption } from '../common/ChipSelect';
import { FormField } from '../common/FormField';
import {
  GROUP_LABELS,
  GROUP_ORDER,
  SIZE_INFO,
  SIZE_ORDER,
  findBreed,
} from '../../data/breeds';
import { radius, spacing, type Theme } from '../../theme';
import {
  BREED_MIXED,
  BREED_OTHER,
  type BreedGroup,
  type DogDraft,
  type DogProfile,
  type Sex,
  type SizeGroup,
} from '../../types/dog';
import { calendarDaysBetween, parseDateKey } from '../../utils/dogAge';
import { pickDogPhoto } from '../../utils/photo';
import { BreedPickerModal, type BreedChoice } from './BreedPickerModal';
import { DateField, type DateStatus } from './DateField';
import { DogAvatar } from './DogAvatar';
import { useStyles, useTheme } from '../../context/ThemeContext';

interface Props {
  visible: boolean;
  /** Hunden som redigeras. null = ny hund. */
  dog: DogProfile | null;
  onClose: () => void;
  onSave: (draft: DogDraft) => void;
  onDelete?: () => void;
}

const SEX_OPTIONS: ChipOption<Sex>[] = [
  { value: 'female', label: 'Tik' },
  { value: 'male', label: 'Hane' },
];
const NEUTERED_OPTIONS: ChipOption<'yes' | 'no'>[] = [
  { value: 'no', label: 'Nej' },
  { value: 'yes', label: 'Ja' },
];
const SIZE_OPTIONS: ChipOption<SizeGroup>[] = SIZE_ORDER.map((s) => ({ value: s, label: SIZE_INFO[s].label }));
const GROUP_OPTIONS: ChipOption<BreedGroup>[] = GROUP_ORDER.map((g) => ({ value: g, label: GROUP_LABELS[g] }));

const MAX_AGE_YEARS = 25;

interface FormState {
  name: string;
  photoUri: string | undefined;
  birthDate: string;
  birthStatus: DateStatus;
  breedId: string | undefined;
  breedName: string;
  size: SizeGroup | undefined;
  group: BreedGroup;
  color: string;
  sex: Sex | undefined;
  neutered: 'yes' | 'no' | undefined;
  weight: string;
  homeDate: string;
  homeStatus: DateStatus;
  chipNumber: string;
  breeder: string;
  vet: string;
  insurance: string;
  notes: string;
}

function emptyForm(): FormState {
  return {
    name: '', photoUri: undefined, birthDate: '', birthStatus: 'empty', breedId: undefined, breedName: '',
    size: undefined, group: 'other', color: '', sex: undefined, neutered: undefined, weight: '',
    homeDate: '', homeStatus: 'empty', chipNumber: '', breeder: '', vet: '', insurance: '', notes: '',
  };
}

function formFromDog(dog: DogProfile): FormState {
  return {
    name: dog.name,
    photoUri: dog.photoUri,
    birthDate: dog.birthDate,
    birthStatus: 'valid',
    breedId: dog.breedId,
    breedName: dog.breedName ?? '',
    size: dog.size,
    group: dog.group,
    color: dog.color ?? '',
    sex: dog.sex,
    neutered: dog.neutered === undefined ? undefined : dog.neutered ? 'yes' : 'no',
    weight: dog.weightKg !== undefined ? String(dog.weightKg).replace('.', ',') : '',
    homeDate: dog.homeDate ?? '',
    homeStatus: dog.homeDate ? 'valid' : 'empty',
    chipNumber: dog.chipNumber ?? '',
    breeder: dog.breeder ?? '',
    vet: dog.vet ?? '',
    insurance: dog.insurance ?? '',
    notes: dog.notes ?? '',
  };
}

type Errors = Partial<Record<'name' | 'birth' | 'breed' | 'size' | 'weight' | 'home', string>>;

function parseWeight(text: string): number | null {
  const n = Number(text.trim().replace(',', '.'));
  return Number.isFinite(n) && n > 0 && n <= 150 ? n : null;
}

function validateForm(form: FormState, now: Date = new Date()): Errors {
  const errors: Errors = {};
  if (form.name.trim().length === 0) errors.name = 'Ange hundens namn.';

  const birth = parseDateKey(form.birthDate);
  if (form.birthStatus !== 'valid' || !birth) {
    errors.birth = 'Ange ett giltigt födelsedatum (dag, månad och år).';
  } else if (calendarDaysBetween(birth, now) < 0) {
    errors.birth = 'Födelsedatumet kan inte ligga i framtiden.';
  } else if (now.getFullYear() - birth.getFullYear() > MAX_AGE_YEARS) {
    errors.birth = 'Kontrollera födelseåret.';
  }

  if (!form.breedId) errors.breed = 'Välj ras.';
  if (form.size === undefined) errors.size = 'Välj storlek.';

  if (form.weight.trim() !== '' && parseWeight(form.weight) === null) {
    errors.weight = 'Ange vikten i kilo, t.ex. 4,5.';
  }

  if (form.homeStatus === 'invalid') {
    errors.home = 'Ogiltigt datum.';
  } else if (form.homeStatus === 'valid' && birth) {
    const home = parseDateKey(form.homeDate);
    if (home && calendarDaysBetween(birth, home) < 0) errors.home = 'Hemkomst kan inte vara före födseln.';
  }
  return errors;
}

const trimmedOrUndefined = (text: string): string | undefined => {
  const t = text.trim();
  return t === '' ? undefined : t;
};

function buildDog(form: FormState): DogDraft {
  const weight = form.weight.trim() === '' ? undefined : parseWeight(form.weight) ?? undefined;
  return {
    name: form.name.trim(),
    photoUri: form.photoUri,
    birthDate: form.birthDate,
    breedId: form.breedId as string,
    breedName: trimmedOrUndefined(form.breedName),
    size: form.size as SizeGroup,
    group: form.group,
    color: trimmedOrUndefined(form.color),
    sex: form.sex,
    neutered: form.neutered === undefined ? undefined : form.neutered === 'yes',
    weightKg: weight,
    homeDate: form.homeStatus === 'valid' ? form.homeDate : undefined,
    chipNumber: trimmedOrUndefined(form.chipNumber),
    breeder: trimmedOrUndefined(form.breeder),
    vet: trimmedOrUndefined(form.vet),
    insurance: trimmedOrUndefined(form.insurance),
    notes: trimmedOrUndefined(form.notes),
  };
}

export function DogFormModal({ visible, dog, onClose, onSave, onDelete }: Props) {
  const { colors } = useTheme();
  const styles = useStyles(makeStyles);
  const insets = useSafeAreaInsets();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [formKey, setFormKey] = useState(0);
  const [showErrors, setShowErrors] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  // Fyll i formuläret varje gång det öppnas. formKey återskapar datumfälten med rätt startvärde.
  useEffect(() => {
    if (!visible) return;
    setForm(dog ? formFromDog(dog) : emptyForm());
    setFormKey((k) => k + 1);
    setShowErrors(false);
    setMoreOpen(false);
  }, [visible, dog]);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const errors = validateForm(form);
  const visibleErrors: Errors = showErrors ? errors : {};
  const isCustomBreed = form.breedId === BREED_MIXED || form.breedId === BREED_OTHER;
  const listedBreed = form.breedId && !isCustomBreed ? findBreed(form.breedId) : undefined;

  const breedLabel = (() => {
    if (!form.breedId) return 'Välj ras';
    if (form.breedId === BREED_MIXED) return 'Blandras';
    if (form.breedId === BREED_OTHER) return 'Annan ras';
    return listedBreed?.name ?? 'Välj ras';
  })();

  const handleBreedSelect = (choice: BreedChoice) => {
    setPickerOpen(false);
    if (choice.kind === 'breed') {
      setForm((prev) => ({
        ...prev,
        breedId: choice.breed.id,
        breedName: '',
        size: choice.breed.size,
        group: choice.breed.group,
      }));
    } else {
      // Behåll tidigare storlek/typ om man redan valt blandras/annan ras, annars måste användaren välja.
      setForm((prev) => {
        const prevWasCustom = prev.breedId === BREED_MIXED || prev.breedId === BREED_OTHER;
        return {
          ...prev,
          breedId: choice.kind,
          size: prevWasCustom ? prev.size : undefined,
          group: prevWasCustom ? prev.group : 'other',
        };
      });
    }
  };

  const handlePickPhoto = async () => {
    try {
      const uri = await pickDogPhoto();
      if (uri) update('photoUri', uri);
    } catch (error) {
      Alert.alert('Bilden kunde inte läggas till', error instanceof Error ? error.message : 'Försök igen.');
    }
  };

  const handleSave = () => {
    setShowErrors(true);
    if (Object.keys(errors).length > 0) return;
    onSave(buildDog(form));
  };

  const handleDelete = () => {
    if (!onDelete) return;
    Alert.alert(
      `Ta bort ${dog?.name ?? 'hunden'}?`,
      `Profilen och all historik för ${dog?.name ?? 'hunden'} (mat, rastning, sömn) tas bort. Det går inte att ångra.`,
      [
        { text: 'Avbryt', style: 'cancel' },
        { text: 'Ta bort', style: 'destructive', onPress: onDelete },
      ],
    );
  };

  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <View style={[styles.container, { paddingTop: insets.top + spacing.sm }]}>
        <View style={styles.header}>
          <Pressable onPress={onClose} hitSlop={12} accessibilityRole="button" accessibilityLabel="Avbryt">
            <Text style={styles.headerAction}>Avbryt</Text>
          </Pressable>
          <Text style={styles.title}>{dog ? 'Redigera hund' : 'Lägg till hund'}</Text>
          <Pressable onPress={handleSave} hitSlop={12} accessibilityRole="button" accessibilityLabel="Spara">
            <Text style={[styles.headerAction, styles.headerSave]}>Spara</Text>
          </Pressable>
        </View>

        <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[styles.form, { paddingBottom: insets.bottom + spacing.xxl }]}
          >
            <View style={styles.photoRow}>
              <DogAvatar photoUri={form.photoUri} size={96} />
              <View style={styles.photoButtons}>
                <Button
                  label={form.photoUri ? 'Byt bild' : 'Välj bild'}
                  icon="camera-plus-outline"
                  variant="secondary"
                  onPress={handlePickPhoto}
                />
                {form.photoUri ? (
                  <Button label="Ta bort bild" variant="danger" onPress={() => update('photoUri', undefined)} />
                ) : null}
              </View>
            </View>

            <FormField label="Namn" required error={visibleErrors.name}>
              <TextInput
                style={styles.input}
                value={form.name}
                onChangeText={(t) => update('name', t)}
                placeholder="T.ex. Tassa"
                placeholderTextColor={colors.textMuted}
                maxLength={40}
                autoCapitalize="words"
                accessibilityLabel="Namn"
              />
            </FormField>

            <FormField
              label="Född"
              required
              error={visibleErrors.birth}
              hint="Används för att räkna ut ålder och visa rätt valpinformation."
            >
              <DateField
                key={`birth-${formKey}`}
                label="Född"
                initialValue={form.birthDate}
                onChange={(value, status) => setForm((p) => ({ ...p, birthDate: value, birthStatus: status }))}
              />
            </FormField>

            <FormField label="Ras" required error={visibleErrors.breed}>
              <Pressable
                onPress={() => setPickerOpen(true)}
                accessibilityRole="button"
                accessibilityLabel={`Ras: ${breedLabel}`}
                style={styles.select}
              >
                <Text style={[styles.selectText, !form.breedId && styles.placeholder]}>{breedLabel}</Text>
                <Text style={styles.chevron}>›</Text>
              </Pressable>
              {listedBreed ? (
                <Text style={styles.derived}>
                  {SIZE_INFO[listedBreed.size].label} · {GROUP_LABELS[listedBreed.group]} (används för råd i valpguiden)
                </Text>
              ) : null}
            </FormField>

            {isCustomBreed ? (
              <>
                <FormField label="Rasnamn" hint="Valfritt, t.ex. ”Labradoodle” eller ”korsning”.">
                  <TextInput
                    style={styles.input}
                    value={form.breedName}
                    onChangeText={(t) => update('breedName', t)}
                    maxLength={60}
                    accessibilityLabel="Rasnamn"
                  />
                </FormField>
                <FormField
                  label="Storlek"
                  required
                  error={visibleErrors.size}
                  hint={
                    form.size
                      ? `Vuxen vikt ${SIZE_INFO[form.size].weight}. Fullvuxen ${SIZE_INFO[form.size].fullGrown}.`
                      : 'Gissa på vuxenstorlek – den styr råden om foder och motion.'
                  }
                >
                  <ChipSelect options={SIZE_OPTIONS} value={form.size} onChange={(v) => update('size', v)} />
                </FormField>
                <FormField label="Typ" hint="Valfritt. Ger extra tips som passar hundens typ.">
                  <ChipSelect
                    options={GROUP_OPTIONS}
                    value={form.group}
                    onChange={(v) => update('group', v ?? 'other')}
                  />
                </FormField>
              </>
            ) : null}

            <FormField label="Färg">
              <TextInput
                style={styles.input}
                value={form.color}
                onChangeText={(t) => update('color', t)}
                placeholder="T.ex. svart med vita tassar"
                placeholderTextColor={colors.textMuted}
                maxLength={60}
                accessibilityLabel="Färg"
              />
            </FormField>

            <FormField label="Kön">
              <ChipSelect options={SEX_OPTIONS} value={form.sex} onChange={(v) => update('sex', v)} allowClear />
            </FormField>

            <Pressable
              onPress={() => setMoreOpen((open) => !open)}
              accessibilityRole="button"
              accessibilityState={{ expanded: moreOpen }}
              style={styles.moreToggle}
            >
              <Text style={styles.moreText}>{moreOpen ? 'Dölj mer information' : 'Mer information (valfritt)'}</Text>
              <Text style={styles.chevron}>{moreOpen ? '⌃' : '⌄'}</Text>
            </Pressable>

            {moreOpen ? (
              <>
                <FormField label="Kastrerad / steriliserad">
                  <ChipSelect
                    options={NEUTERED_OPTIONS}
                    value={form.neutered}
                    onChange={(v) => update('neutered', v)}
                    allowClear
                  />
                </FormField>
                <FormField label="Vikt (kg)" error={visibleErrors.weight}>
                  <TextInput
                    style={styles.input}
                    value={form.weight}
                    onChangeText={(t) => update('weight', t)}
                    placeholder="T.ex. 4,5"
                    placeholderTextColor={colors.textMuted}
                    keyboardType="decimal-pad"
                    accessibilityLabel="Vikt i kilo"
                  />
                </FormField>
                <FormField label="Hemkomstdatum" error={visibleErrors.home} hint="Dagen hunden kom hem till dig.">
                  <DateField
                    key={`home-${formKey}`}
                    label="Hemkomstdatum"
                    initialValue={form.homeDate}
                    onChange={(value, status) => setForm((p) => ({ ...p, homeDate: value, homeStatus: status }))}
                  />
                </FormField>
                <FormField label="Chipnummer" hint="15 siffror, finns i vaccinationsbeviset eller registreringen.">
                  <TextInput
                    style={styles.input}
                    value={form.chipNumber}
                    onChangeText={(t) => update('chipNumber', t)}
                    keyboardType="number-pad"
                    maxLength={20}
                    accessibilityLabel="Chipnummer"
                  />
                </FormField>
                <FormField label="Uppfödare">
                  <TextInput
                    style={styles.input}
                    value={form.breeder}
                    onChangeText={(t) => update('breeder', t)}
                    maxLength={80}
                    accessibilityLabel="Uppfödare"
                  />
                </FormField>
                <FormField label="Veterinär">
                  <TextInput
                    style={styles.input}
                    value={form.vet}
                    onChangeText={(t) => update('vet', t)}
                    maxLength={80}
                    accessibilityLabel="Veterinär"
                  />
                </FormField>
                <FormField label="Försäkring">
                  <TextInput
                    style={styles.input}
                    value={form.insurance}
                    onChangeText={(t) => update('insurance', t)}
                    placeholder="Bolag och ev. försäkringsnummer"
                    placeholderTextColor={colors.textMuted}
                    maxLength={80}
                    accessibilityLabel="Försäkring"
                  />
                </FormField>
                <FormField label="Anteckningar" hint="T.ex. allergier, mediciner eller annat viktigt.">
                  <TextInput
                    style={[styles.input, styles.multiline]}
                    value={form.notes}
                    onChangeText={(t) => update('notes', t)}
                    multiline
                    maxLength={500}
                    accessibilityLabel="Anteckningar"
                  />
                </FormField>
              </>
            ) : null}

            {showErrors && Object.keys(errors).length > 0 ? (
              <Text style={styles.formError}>Kontrollera de markerade fälten ovan.</Text>
            ) : null}

            <View style={styles.actions}>
              <Button label="Spara" onPress={handleSave} />
              {dog && onDelete ? (
                <Button label="Ta bort hunden och historiken" variant="danger" icon="trash-can-outline" onPress={handleDelete} />
              ) : null}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>

        <BreedPickerModal
          visible={pickerOpen}
          selectedId={form.breedId}
          onClose={() => setPickerOpen(false)}
          onSelect={handleBreedSelect}
        />
      </View>
    </Modal>
  );
}

const makeStyles = ({ colors }: Theme) =>
  StyleSheet.create({
  flex: { flex: 1 },
  container: { flex: 1, backgroundColor: colors.surface },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  title: { fontSize: 17, fontWeight: '700', color: colors.text },
  headerAction: { fontSize: 16, fontWeight: '600', color: colors.textMuted },
  headerSave: { color: colors.text },
  form: { padding: spacing.xl, gap: spacing.xl },
  photoRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.lg },
  photoButtons: { flex: 1, gap: spacing.xs },
  input: {
    minHeight: 48,
    paddingHorizontal: spacing.md,
    fontSize: 16,
    color: colors.text,
    backgroundColor: colors.background,
    borderRadius: radius.md,
  },
  multiline: { minHeight: 96, paddingTop: spacing.md, textAlignVertical: 'top' },
  select: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 48,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.background,
    borderRadius: radius.md,
  },
  selectText: { fontSize: 16, color: colors.text },
  placeholder: { color: colors.textMuted },
  chevron: { fontSize: 20, color: colors.textMuted },
  derived: { fontSize: 13, color: colors.textMuted, lineHeight: 18 },
  moreToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.md,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  moreText: { fontSize: 16, fontWeight: '600', color: colors.text },
  formError: { fontSize: 14, color: colors.danger, textAlign: 'center' },
  actions: { gap: spacing.sm, marginTop: spacing.sm },
});
