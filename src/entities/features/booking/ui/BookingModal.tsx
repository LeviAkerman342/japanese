// src/features/booking/ui/BookingModal.tsx
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const schema = z.object({
  name: z.string().min(2, "Минимум 2 символа"),
  phone: z.string().regex(/^[\d\s+()]+$/, "Неверный номер"),
  date: z.string().min(1, "Выберите дату"),
  time: z.string().min(1, "Выберите время"),
  guests: z.string().min(1, "Укажите количество гостей"),
});

type FormData = z.infer<typeof schema>;

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const BookingModal = ({ isOpen, onClose }: Props) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
    resolver: zodResolver(schema)
  });

  const onSubmit = (data: FormData) => {
    console.log("Бронь:", data);
    alert("Столик успешно забронирован! Мы свяжемся с вами в ближайшее время.");
    reset();
    onClose();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="modal-overlay"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.85, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="modal-title">Бронь столика</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="modal-form">
          <input {...register("name")} placeholder="Ваше имя" className="modal-input" />
          {errors.name && <p className="modal-error">{errors.name.message}</p>}

          <input {...register("phone")} placeholder="Телефон" className="modal-input" />
          {errors.phone && <p className="modal-error">{errors.phone.message}</p>}

          <div className="modal-grid">
            <input {...register("date")} type="date" className="modal-input" />
            <input {...register("time")} type="time" className="modal-input" />
            <select {...register("guests")} className="modal-select">
              <option value="">Гостей</option>
              {[1,2,3,4,5,6,8,10].map(n => (
                <option key={n} value={n}>{n}</option>
              ))}
            </select>
          </div>
          {errors.date && <p className="modal-error">{errors.date.message}</p>}
          {errors.time && <p className="modal-error">{errors.time.message}</p>}
          {errors.guests && <p className="modal-error">{errors.guests.message}</p>}

          <button type="submit" className="modal-submit">
            Забронировать
          </button>
        </form>
      </motion.div>
    </motion.div>
  );
};