import { useEffect, useRef, useState } from 'react';
import { DateRange } from 'react-date-range';

import format from 'date-fns/format';
import { addDays } from 'date-fns';
import { es } from 'date-fns/locale';
import 'react-date-range/dist/styles.css';
import 'react-date-range/dist/theme/default.css';
import "./calendario.css"

const DateRangeComp = ({ onChange }) => {
  const [open, setOpen] = useState(false);
  const refOne = useRef(null);



  const [range, setRange] = useState([
    {
      startDate: new Date(),
      endDate: addDays(new Date(), 7),
      key: 'selection',
    },
  ]);

  useEffect(() => {
    document.addEventListener('keydown', hideOnEscape, true);
    document.addEventListener('click', hideOnClickOutside, true);
  }, []);

  const hideOnEscape = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const hideOnClickOutside = (e) => {
    if (refOne.current && !refOne.current.contains(e.target)) {
      setOpen(false);
    }
  };

  return (
    <div className="calendarWrap">
      <input
        value={`${format(range[0].startDate, 'dd/MM/yyyy')} a ${format(range[0].endDate, 'dd/MM/yyyy')}`}
        readOnly
        className="inputBox"
        onClick={() => setOpen((open) => !open)}
      />

      <div ref={refOne}>
        {open && (
          <DateRange
            onChange={(item) => {
              const nuevaRango = [item.selection];
              setRange(nuevaRango);

              if (onChange) {
                onChange([
                  item.selection.startDate,
                  item.selection.endDate
                ]);
              }
            }}
            editableDateInputs={true}
            moveRangeOnFirstSelection={false}
            ranges={range}
            locale={es}
            months={2}
            
            direction="horizontal"
            className="calendarElement"
            minDate={new Date()}
           
          />
        )}
      </div>
    </div>
  );
};

export default DateRangeComp;