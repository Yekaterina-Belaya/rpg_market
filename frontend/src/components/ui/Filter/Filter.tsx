import { TGuildType } from '@/types/guild';
import { FC } from 'react';
import { Select } from '../Select/Select';
import { FormControl } from '../FormControl/FormControl';
import { Controller, SubmitHandler, useForm } from 'react-hook-form';
import { TSort } from '@/api/services/products.service';
import { TManaCost } from '@/types/manaCost';
import { FOCUS_TYPES, TFocusType } from '@/types/focusType';
import { TWeaponType, WEAPON_TYPES } from '@/types/weaponType';
import { TUndeadType, UNDEAD_TYPES } from '@/types/undeadType';
import { ChipGroup } from '../ChipGroup/ChipGroup';
import { TElementType } from '@/types/elementType';
import { InputCheckbox } from '../InputCheckbox/InputCheckbox';
import { Toggle } from '../Toggle/Toggle';
import { Button } from '../Button/Button';

//унифицировать до уровня switch по типу поля

type TProps = {
  guild: TGuildType;
};

type TFormInput = {
  inStock: boolean;
  priceMin: number;
  priceMax: number;
  sort: TSort | null;
  manaCost?: TManaCost;
  metalType?: string;
  focusType?: TFocusType;
  weaponType?: TWeaponType;
  undeadType?: TUndeadType;
  elementType?: TElementType;
  isInvisible?: boolean;
  isHealing?: boolean;
  isMassEffect?: boolean;
  isReusable?: boolean;
  isAntinecro?: boolean;
};

export const Filter: FC<TProps> = ({ guild }) => {
  const { control, handleSubmit, reset } = useForm<TFormInput>({
    defaultValues: {
      inStock: false,
      priceMin: 0,
      priceMax: 0,
      sort: null,
    },
  });

  const metalTypes = [''];

  const focusChips = FOCUS_TYPES.map((t) => ({ label: t }));
  const weaponChips = WEAPON_TYPES.map((t) => ({ label: t }));
  const undeadChips = UNDEAD_TYPES.map((t) => ({ label: t }));

  const handleSelect = () => {
    return [];
  };

  const onSubmit: SubmitHandler<TFormInput> = (item) => {
    // mutate
    console.log(item);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <Controller
        name="inStock"
        control={control}
        render={({ field, fieldState }) => (
          <FormControl label="В наличии" error={fieldState.error?.message}>
            <Toggle onChange={handleSelect}></Toggle>
          </FormControl>
        )}
      ></Controller>

      {guild == 'warrior' && (
        <Controller
          name="metalType"
          control={control}
          render={({ field, fieldState }) => (
            <FormControl label="Тип металла" error={fieldState.error?.message}>
              <Select
                title="Тип металла"
                options={metalTypes}
                {...field}
                onChange={handleSelect}
              ></Select>
            </FormControl>
          )}
        ></Controller>
      )}

      {guild == 'warrior' && (
        <Controller
          name="weaponType"
          control={control}
          render={({ field, fieldState }) => (
            <FormControl label="Тип оружия" error={fieldState.error?.message}>
              <ChipGroup
                chips={focusChips}
                onClick={handleSelect}
                {...field}
              ></ChipGroup>
            </FormControl>
          )}
        ></Controller>
      )}

      {guild == 'mage' && (
        <Controller
          name="focusType"
          control={control}
          render={({ field, fieldState }) => (
            <FormControl label="Тип фокуса" error={fieldState.error?.message}>
              <ChipGroup
                chips={focusChips}
                onClick={handleSelect}
                {...field}
              ></ChipGroup>
            </FormControl>
          )}
        ></Controller>
      )}

      {guild == 'necromancer' && (
        <Controller
          name="undeadType"
          control={control}
          render={({ field, fieldState }) => (
            <FormControl label="Тип нежити" error={fieldState.error?.message}>
              <ChipGroup
                chips={undeadChips}
                onClick={handleSelect}
                {...field}
              ></ChipGroup>
            </FormControl>
          )}
        ></Controller>
      )}

      <Controller
        name="isInvisible"
        control={control}
        render={({ field, fieldState }) => (
          <FormControl error={fieldState.error?.message}>
            <InputCheckbox label="Невидимость" {...field}></InputCheckbox>
          </FormControl>
        )}
      ></Controller>

      <Controller
        name="isHealing"
        control={control}
        render={({ field, fieldState }) => (
          <FormControl error={fieldState.error?.message}>
            <InputCheckbox label="Излечение" {...field}></InputCheckbox>
          </FormControl>
        )}
      ></Controller>

      <Controller
        name="isMassEffect"
        control={control}
        render={({ field, fieldState }) => (
          <FormControl error={fieldState.error?.message}>
            <InputCheckbox label="Массовый эффект" {...field}></InputCheckbox>
          </FormControl>
        )}
      ></Controller>

      <Controller
        name="isReusable"
        control={control}
        render={({ field, fieldState }) => (
          <FormControl error={fieldState.error?.message}>
            <InputCheckbox
              label="Неоднократное использование"
              {...field}
            ></InputCheckbox>
          </FormControl>
        )}
      ></Controller>

      {guild === 'mage' && (
        <Controller
          name="isAntinecro"
          control={control}
          render={({ field, fieldState }) => (
            <FormControl error={fieldState.error?.message}>
              <InputCheckbox label="Антинекромантия" {...field}></InputCheckbox>
            </FormControl>
          )}
        ></Controller>
      )}

      <Button type="submit" level="primary" text="Применить" />
    </form>
  );
};
