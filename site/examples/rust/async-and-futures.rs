use std::pin::{Pin, pin};
use std::sync::Arc;
use std::task::{Context, Poll, Wake};
use std::thread::{self, Thread};

struct Answer { polls: u32 } // Ready after three polls

impl Future for Answer {
    type Output = u32;
    fn poll(mut self: Pin<&mut Self>, context: &mut Context) -> Poll<u32> {
        self.polls += 1;
        println!("  poll {}", self.polls);
        if self.polls == 3 { return Poll::Ready(850); }
        context.waker().wake_by_ref(); // "Poll me again, please"
        Poll::Pending
    }
}

async fn fare(seat: &str) -> u32 {
    println!("Looking up {seat}");
    Answer { polls: 0 }.await
}

struct WakeThread(Thread);
impl Wake for WakeThread {
    fn wake(self: Arc<Self>) { self.0.unpark(); }
}

// A tiny runtime: it runs one future, and sleeps while that one waits
fn block_on<F: Future>(future: F) -> F::Output {
    let mut future = pin!(future);
    let waker = Arc::new(WakeThread(thread::current())).into();
    loop {
        match future.as_mut().poll(&mut Context::from_waker(&waker)) {
            Poll::Ready(value) => return value,
            Poll::Pending => thread::park(),
        }
    }
}

fn main() {
    let work = fare("C2");
    println!("Nothing has happened yet");
    println!("The fare is ৳{}", block_on(work));
}
