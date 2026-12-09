import { TIP_OPTIONS } from '../../constants';

type TipPercentageFormProps = {
  tip: number;
  onSetTip: (tip: number) => void;
};

export function TipPercentageForm({ tip, onSetTip }: TipPercentageFormProps) {
  return (
    <fieldset className="border-sand border-t pt-5">
      <legend className="sr-only">Porcentaje de propina</legend>

      <h3 className="text-forest mb-4 text-xl">Propina</h3>

      <div className="grid grid-cols-3 gap-2">
        {TIP_OPTIONS.map((percentage) => (
          <button
            key={percentage}
            type="button"
            aria-pressed={tip === percentage}
            onClick={() => onSetTip(percentage)}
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
    </fieldset>
  );
}
