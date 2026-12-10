import { useState } from 'react';
import { MAX_TIP, MIN_TIP, TIP_OPTIONS } from '../../constants';
import { isValidTip } from '../../utils';

type TipPercentageFormProps = {
  tip: number;
  onSetTip: (percentage: number) => void;
};

export function TipPercentageForm({ tip, onSetTip }: TipPercentageFormProps) {
  const [customTip, setCustomTip] = useState(() =>
    tip === 0 || TIP_OPTIONS.some((percentage) => percentage === tip)
      ? ''
      : String(tip),
  );

  const error =
    customTip !== '' && !isValidTip(Number(customTip))
      ? `Introduce un porcentaje entre ${MIN_TIP} y ${MAX_TIP}.`
      : '';

  function handlePreset(percentage: number) {
    setCustomTip('');
    onSetTip(percentage);
  }

  function handleCustomTip(value: string) {
    setCustomTip(value);

    if (value === '') {
      onSetTip(0);
      return;
    }

    const percentage = Number(value);

    if (isValidTip(percentage)) {
      onSetTip(percentage);
    }
  }

  return (
    <fieldset className="flex flex-col gap-3">
      <legend className="sr-only">Porcentaje de propina</legend>

      <h3 className="text-forest text-xl font-semibold">Propina</h3>

      <div className="grid grid-cols-3 gap-3">
        {TIP_OPTIONS.map((percentage) => (
          <button
            key={percentage}
            type="button"
            aria-pressed={tip === percentage}
            onClick={() => handlePreset(percentage)}
            className={`focus-visible:outline-forest cursor-pointer rounded-lg px-3 py-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 ${
              tip === percentage
                ? 'bg-forest text-ivory'
                : 'bg-sage text-forest hover:bg-sand'
            }`}
          >
            {percentage}%
          </button>
        ))}
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="custom-tip" className="text-bark text-sm font-semibold">
          Propina personalizada (%)
        </label>

        <input
          id="custom-tip"
          type="number"
          min={MIN_TIP}
          max={MAX_TIP}
          step="any"
          value={customTip}
          onChange={(event) => handleCustomTip(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'custom-tip-error' : undefined}
          placeholder="Introduce un porcentaje"
          className="border-sand bg-ivory focus-visible:outline-forest w-full rounded-lg border p-3 focus-visible:outline-2"
        />

        {error && (
          <p
            id="custom-tip-error"
            role="alert"
            className="text-terracotta text-sm"
          >
            {error}
          </p>
        )}
      </div>
    </fieldset>
  );
}
