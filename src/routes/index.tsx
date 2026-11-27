import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, BookOpen, Check, Sparkles } from "lucide-react";
import { useRef, useState, type FormEvent } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { lessons } from "@/data/lessons";
import { isCorrectKanaAnswer } from "@/lib/practice";

export const Route = createFileRoute("/")({ component: RouteComponent });

function RouteComponent() {
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [cardIndex, setCardIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [incorrect, setIncorrect] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const lesson = lessons.find((item) => item.id === lessonId);
  const card = lesson?.cards[cardIndex];
  const complete = Boolean(lesson && cardIndex >= lesson.cards.length);
  const progress = lesson ? Math.min(cardIndex, lesson.cards.length) : 0;

  function startLesson(id: string) {
    setLessonId(id);
    setCardIndex(0);
    setAnswer("");
    setIncorrect(false);
  }

  function backToLessons() {
    setLessonId(null);
    setCardIndex(0);
    setAnswer("");
    setIncorrect(false);
  }

  function submitAnswer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!lesson || !card) return;

    if (isCorrectKanaAnswer(answer, card.answer)) {
      setCardIndex((current) => current + 1);
      setAnswer("");
      setIncorrect(false);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      setIncorrect(true);
    }
  }

  return (
    <main className="min-h-dvh bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-100/70 via-background to-background text-foreground dark:from-amber-950/20">
      <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col px-4 py-4 sm:px-8 sm:py-10">
        <header className="flex items-center justify-between">
          <a
            className="flex items-center gap-3"
            href="/"
            aria-label="Trang chủ Kotoba"
          >
            <span className="flex size-10 items-center justify-center rounded-2xl bg-amber-300 text-amber-950 shadow-sm dark:bg-amber-400">
              <Sparkles className="size-5" aria-hidden="true" />
            </span>
            <span>
              <span className="block text-sm font-semibold tracking-tight">
                kotoba
              </span>
              <span className="block text-xs text-muted-foreground">
                Học tiếng Nhật, mỗi từ một chút
              </span>
            </span>
          </a>
          <Badge variant="outline" className="rounded-full px-3 py-1">
            <BookOpen className="mr-1.5 size-3.5" aria-hidden="true" />
            {lessons.length} bài học
          </Badge>
        </header>

        {!lesson ? (
          <section className="flex flex-1 flex-col justify-center py-12">
            <div className="mb-10 max-w-2xl">
              <p className="mb-4 text-sm font-medium tracking-wide text-amber-700 dark:text-amber-300">
                LUYỆN TẬP TIẾNG NHẬT
              </p>
              <h1 className="font-heading text-4xl leading-[1.08] font-semibold tracking-tight sm:text-6xl">
                Bài học nhỏ.
                <br />
                Từ vựng nhớ lâu.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                Chọn một bài học, nhớ lại từ tiếng Nhật và tiến bộ từng từ một.
              </p>
            </div>

            {lessons.length === 0 ? (
              <div
                role="status"
                className="rounded-3xl border border-border bg-card p-8 text-muted-foreground"
              >
                Hiện chưa có bài học từ vựng.
              </div>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {lessons.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => startLesson(item.id)}
                    className="group rounded-3xl border border-border/80 bg-card p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-amber-400/70 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span className="flex items-center justify-between">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-muted text-sm font-semibold text-muted-foreground group-hover:bg-amber-100 group-hover:text-amber-900 dark:group-hover:bg-amber-900/40 dark:group-hover:text-amber-200">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <ArrowRight
                        className="size-4 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="mt-5 block text-base font-semibold leading-snug">
                      {item.title}
                    </span>
                    <span className="mt-2 block text-sm text-muted-foreground">
                      {item.cards.length} thẻ từ vựng
                    </span>
                  </button>
                ))}
              </div>
            )}
          </section>
        ) : complete ? (
          <section className="flex flex-1 flex-col items-center justify-center py-16 text-center">
            <div className="mb-6 flex size-16 items-center justify-center rounded-3xl bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-200">
              <Check className="size-8" aria-hidden="true" />
            </div>
            <Badge variant="secondary" className="rounded-full">
              Hoàn thành bài học
            </Badge>
            <h1 className="mt-5 max-w-2xl text-3xl font-semibold tracking-tight sm:text-5xl">
              Bạn làm tốt lắm!
            </h1>
            <p className="mt-3 text-muted-foreground">
              Bạn đã hoàn thành {lesson.title}.
            </p>
            <Button className="mt-8 rounded-full px-5" onClick={backToLessons}>
              <ArrowLeft /> Về danh sách bài học
            </Button>
          </section>
        ) : card ? (
          <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-start pt-5 pb-8 sm:justify-center sm:py-12">
            <div className="mb-5 flex items-center justify-between gap-4">
              <Button
                variant="ghost"
                className="-ml-3 rounded-full"
                onClick={backToLessons}
              >
                <ArrowLeft /> Bài học
              </Button>
              <span className="text-sm font-medium text-muted-foreground">
                {progress + 1}{" "}
                <span className="text-muted-foreground/60">/</span>{" "}
                {lesson.cards.length}
              </span>
            </div>
            <div
              className="mb-7 h-2 overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-label="Tiến độ bài học"
              aria-valuemin={0}
              aria-valuemax={lesson.cards.length}
              aria-valuenow={progress}
            >
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-300"
                style={{ width: `${(progress / lesson.cards.length) * 100}%` }}
              />
            </div>
            <p className="mb-2 text-sm font-medium text-amber-700 dark:text-amber-300">
              {lesson.title}
            </p>
            <div className="rounded-[1.75rem] border border-border/80 bg-card p-6 shadow-lg shadow-black/[0.035] sm:rounded-[2rem] sm:p-11 sm:shadow-xl">
              <p className="text-xs font-semibold tracking-[0.16em] text-muted-foreground uppercase">
                Hãy viết từ này bằng tiếng Nhật
              </p>
              <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
                {card.prompt}
              </h1>
              <form className="mt-9" onSubmit={submitAnswer}>
                <label htmlFor="japanese-answer" className="sr-only">
                  Đáp án tiếng Nhật bằng kana
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    ref={inputRef}
                    id="japanese-answer"
                    name="answer"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    value={answer}
                    onChange={(event) => {
                      setAnswer(event.target.value);
                      setIncorrect(false);
                    }}
                    placeholder="Nhập từ tiếng Nhật…"
                    aria-describedby={incorrect ? "answer-feedback" : undefined}
                    className="h-12 w-full min-w-0 rounded-xl border border-input bg-background px-4 text-base shadow-xs outline-none transition placeholder:text-muted-foreground/70 focus-visible:border-amber-500 focus-visible:ring-2 focus-visible:ring-amber-500/40 sm:flex-1"
                  />
                  <Button
                    type="submit"
                    className="h-12 rounded-xl px-5"
                    disabled={!answer.trim()}
                  >
                    Kiểm tra <ArrowRight />
                  </Button>
                </div>
                <p
                  id="answer-feedback"
                  aria-live="polite"
                  className={`mt-3 min-h-6 text-sm ${incorrect ? "font-medium text-destructive" : "text-muted-foreground"}`}
                >
                  {incorrect
                    ? "Chưa đúng. Hãy thử lại nhé — đáp án vẫn được giữ kín."
                    : "Hãy dùng đúng hệ chữ kana như trong bài học."}
                </p>
              </form>
            </div>
          </section>
        ) : null}

        <footer className="mt-auto pt-8 text-center text-xs text-muted-foreground/70">
          Cứ từ từ nhé. Mỗi lần một từ.
        </footer>
      </div>
    </main>
  );
}
